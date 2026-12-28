import fs from "node:fs";
import { execFileSync } from "node:child_process";
const cfg = fs.readFileSync(process.env.APPDATA + "/xdg.config/.wrangler/config/default.toml", "utf8");
const token = cfg.match(/oauth_token\s*=\s*"([^"]+)"/)[1];
const acc = "9af6fa79254dc65458026924d8698775";
const raw = execFileSync("curl.exe", ["-s", "--max-time", "40", "-H", `Authorization: Bearer ${token}`, `https://api.cloudflare.com/client/v4/accounts/${acc}/pages/projects/zhongsai-website-v2/deployments?per_page=12`], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
const body = JSON.parse(raw); if (!body.success) { console.log("ERR", JSON.stringify(body.errors)); process.exit(1); }
const list = body.result.map(d => ({
  id: d.id, short: d.short_id, environment: d.environment, branch: d.deployment_trigger?.metadata?.branch,
  commit: d.deployment_trigger?.metadata?.commit_hash?.slice(0, 10), dirty: d.deployment_trigger?.metadata?.commit_dirty,
  created_on: d.created_on, url: d.url, aliases: d.aliases,
  stages: (d.stages || []).map(s => `${s.name}:${s.status}`),
}));
fs.writeFileSync("docs/WEB-DESIGN-02/evidence/preview-deployments.json", JSON.stringify({ fetchedAt: new Date().toISOString(), deployments: list }, null, 2));
for (const d of list) console.log(d.environment, d.created_on, d.branch, d.commit, d.short, d.url, d.aliases?.join(","));
