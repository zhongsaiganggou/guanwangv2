import fs from "node:fs";
import { execFileSync } from "node:child_process";
const cfg = fs.readFileSync(process.env.APPDATA + "/xdg.config/.wrangler/config/default.toml", "utf8");
const m = cfg.match(/oauth_token\s*=\s*"([^"]+)"/); if (!m) { console.log("NO_TOKEN"); process.exit(1); }
const token = m[1];
const acc = "9af6fa79254dc65458026924d8698775";
const raw = execFileSync("curl.exe", ["-s", "--max-time", "40", "-H", `Authorization: Bearer ${token}`, `https://api.cloudflare.com/client/v4/accounts/${acc}/pages/projects/zhongsai-website-v2`], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
let body; try { body = JSON.parse(raw); } catch { console.log("BAD_JSON", raw.slice(0, 300)); process.exit(1); }
if (!body.success) { console.log("ERR", JSON.stringify(body.errors)); process.exit(1); }
const res = body.result;
function cfgSummary(c = {}) {
  return {
    envVars: Object.fromEntries(Object.entries(c.env_vars || {}).map(([k, v]) => [k, { type: v?.type, hasValue: !!v?.value }])),
    d1: Object.fromEntries(Object.entries(c.d1_databases || {}).map(([k, v]) => [k, { name: v?.name, id: v?.id }])),
    r2: Object.fromEntries(Object.entries(c.r2_buckets || {}).map(([k, v]) => [k, { name: v?.name }])),
    kv: Object.keys(c.kv_namespaces || {}),
    compat: c.compatibility_date,
  };
}
const out = {
  fetchedAt: new Date().toISOString(),
  project: res.name,
  production_branch: res.production_branch,
  subdomain: res.subdomain,
  domains: res.domains,
  latest_deployments: (res.latest_deployments || []).slice(0, 8).map(d => ({ id: d.id, environment: d.environment, branch: d.deployment_trigger?.metadata?.branch, created_on: d.created_on, short_hash: d.deployment_trigger?.metadata?.commit_hash?.slice(0, 8), commit_message: d.deployment_trigger?.metadata?.commit_message?.slice(0, 80) })),
  production: cfgSummary(res.deployment_configs?.production),
  preview: cfgSummary(res.deployment_configs?.preview),
};
fs.writeFileSync("docs/WEB-DESIGN-02/evidence/preview-cloudflare-config.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
