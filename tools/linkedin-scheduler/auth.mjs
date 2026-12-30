import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * One-time OAuth 2.0 helper for LinkedIn Developer App.
 * Reads LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET from tools/linkedin-scheduler/.env.local
 * and saves the resulting access token + author URN into tools/linkedin-scheduler/token.json (never commit!).
 */
const DIR = path.dirname(fileURLToPath(import.meta.url));
const ENV_FILE = path.join(DIR, '.env.local');
const TOKEN_FILE = path.join(DIR, 'token.json');

function loadEnv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
  return out;
}

const env = { ...loadEnv(ENV_FILE), ...process.env };
const CLIENT_ID = env.LINKEDIN_CLIENT_ID;
const CLIENT_SECRET = env.LINKEDIN_CLIENT_SECRET;
const REDIRECT_URI = env.LINKEDIN_REDIRECT_URI || 'http://localhost:8787/callback';
const SCOPES = env.LINKEDIN_SCOPES || 'openid profile w_member_social';

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('Missing LINKEDIN_CLIENT_ID or LINKEDIN_CLIENT_SECRET in tools/linkedin-scheduler/.env.local');
  process.exit(1);
}

const state = Math.random().toString(36).slice(2);
const authUrl = new URL('https://www.linkedin.com/oauth/v2/authorization');
authUrl.searchParams.set('response_type', 'code');
authUrl.searchParams.set('client_id', CLIENT_ID);
authUrl.searchParams.set('redirect_uri', REDIRECT_URI);
authUrl.searchParams.set('state', state);
authUrl.searchParams.set('scope', SCOPES);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== '/callback') {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const code = url.searchParams.get('code');
  const err = url.searchParams.get('error_description') || url.searchParams.get('error');
  if (err || !code) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`LinkedIn auth failed: ${err || 'missing code'}`);
    server.close();
    process.exit(1);
  }

  try {
    const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error(`Token exchange failed: ${JSON.stringify(tokenData)}`);
    }

    const meRes = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const me = await meRes.json();
    if (!meRes.ok || !me.sub) {
      throw new Error(`Failed to read userinfo: ${JSON.stringify(me)}`);
    }

    const record = {
      access_token: tokenData.access_token,
      expires_in: tokenData.expires_in,
      obtained_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + (tokenData.expires_in || 5184000) * 1000).toISOString(),
      author_urn: `urn:li:person:${me.sub}`,
      name: me.name || '',
      scope: SCOPES,
    };
    fs.writeFileSync(TOKEN_FILE, JSON.stringify(record, null, 2), 'utf8');

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<h2>LinkedIn 授权成功！</h2><p>已保存本地令牌至 token.json，账号：${record.name}（${record.author_urn}）。现在可以关闭此页面。</p>`);
    console.log(`SUCCESS: Authorized ${record.name} (${record.author_urn}), valid until ${record.expires_at}`);
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(String(e));
    console.error(e);
  } finally {
    server.close();
  }
});

server.listen(8787, '127.0.0.1', () => {
  console.log('Open this URL in your browser to authorize LinkedIn:');
  console.log(authUrl.toString());
  if (process.platform === 'win32') {
    exec(`start "" "${authUrl.toString()}"`);
  }
});
