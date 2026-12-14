#!/usr/bin/env node
/**
 * Bing Webmaster 数据拉取（中赛钢构，v3 自动发文的搜索信号替代源）
 *
 * 背景：云主机出口被挡在 Google 之外（www.googleapis.com / oauth2.googleapis.com 不通），
 * GSC 拉取在自动化环境里不可用；Bing Webmaster API 可直连，作为真实搜索信号源。
 *
 * 用法：
 *   node scripts/bing-pull.mjs                 # 近 28 天（以 Bing 返回的最新日期为终点）
 *   node scripts/bing-pull.mjs --days 90
 *   node scripts/bing-pull.mjs --window week   # 只聚合最近 7 天
 *   node scripts/bing-pull.mjs --dry           # 只打印概要，不写文件
 *
 * 凭据：环境变量 BING_WEBMASTER_API_KEY，或 ../credentials.env 中的同名键（禁打印明文）
 * 输出：docs/bing-history/bing-YYYYMMDD.json，结构刻意对齐 GSC 导出（queries/pages 为 list，
 *       每项 {keys, clicks, impressions, ctr, position}），便于评分脚本统一读取。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "docs/bing-history");
const SITE = "https://zhongsai-steelstructure.com/";
const BASE = "https://ssl.bing.com/webmaster/api.svc/json/";

const argv = process.argv.slice(2);
const daysArg = argv.indexOf("--days");
const windowArg = argv.indexOf("--window");
const DRY = argv.includes("--dry");
const WINDOW_DAYS = windowArg >= 0 ? 7 : daysArg >= 0 ? Number(argv[daysArg + 1]) : 28;

function loadKey() {
  if (process.env.BING_WEBMASTER_API_KEY) return process.env.BING_WEBMASTER_API_KEY.trim();
  const envPath = path.resolve(ROOT, "../credentials.env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
      const m = line.match(/^\s*BING_WEBMASTER_API_KEY\s*=\s*(.+)\s*$/);
      if (m) return m[1].trim();
    }
  }
  throw new Error("缺少 BING_WEBMASTER_API_KEY（环境变量或 ../credentials.env）");
}

const KEY = loadKey();

async function call(endpoint, params = {}) {
  const qs = new URLSearchParams({ apikey: KEY, ...params });
  const res = await fetch(`${BASE}${endpoint}?${qs}`, {
    headers: { "User-Agent": "zhongsai-content-bot/1.0" },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`${endpoint} HTTP ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json.d)) throw new Error(`${endpoint} 返回结构异常`);
  return json.d;
}

// Bing 日期形如 /Date(1787875200000)/
const toDate = (v) => {
  const m = typeof v === "string" && v.match(/\/Date\((\d+)/);
  return m ? new Date(Number(m[1])).toISOString().slice(0, 10) : v;
};

function aggregate(rows, keyField) {
  const map = new Map();
  for (const r of rows) {
    const key = r[keyField];
    if (!key) continue;
    const imp = r.Impressions || 0;
    const cur = map.get(key) || { impressions: 0, clicks: 0, posWeighted: 0, posWeight: 0 };
    cur.impressions += imp;
    cur.clicks += r.Clicks || 0;
    if (r.AvgImpressionPosition > 0) {
      cur.posWeighted += r.AvgImpressionPosition * Math.max(imp, 1);
      cur.posWeight += Math.max(imp, 1);
    }
    map.set(key, cur);
  }
  return [...map.entries()]
    .map(([key, v]) => ({
      keys: [key],
      clicks: v.clicks,
      impressions: v.impressions,
      ctr: v.impressions ? Number((v.clicks / v.impressions).toFixed(4)) : 0,
      position: v.posWeight ? Number((v.posWeighted / v.posWeight).toFixed(1)) : null,
    }))
    .sort((a, b) => b.impressions - a.impressions);
}

const main = async () => {
  const [qRaw, pRaw, traffic, crawl] = await Promise.all([
    call("GetQueryStats", { siteUrl: SITE }),
    call("GetPageStats", { siteUrl: SITE }),
    call("GetRankAndTrafficStats", { siteUrl: SITE }),
    call("GetCrawlStats", { siteUrl: SITE }),
  ]);

  const qRows = qRaw.map((r) => ({ ...r, Date: toDate(r.Date) }));
  const pRows = pRaw.map((r) => ({ ...r, Date: toDate(r.Date) }));
  const daily = traffic.map((r) => ({ date: toDate(r.Date), clicks: r.Clicks, impressions: r.Impressions }));

  const allDates = [...qRows.map((r) => r.Date), ...pRows.map((r) => r.Date)].filter(Boolean).sort();
  const endDate = allDates[allDates.length - 1];
  const startRef = new Date(`${endDate}T00:00:00Z`);
  startRef.setUTCDate(startRef.getUTCDate() - (WINDOW_DAYS - 1));
  const startDate = startRef.toISOString().slice(0, 10);

  const inWin = (r) => r.Date >= startDate && r.Date <= endDate;
  const queries = aggregate(qRows.filter(inWin), "Query");
  const pages = aggregate(pRows.filter(inWin), "Query");
  const dailyWin = daily.filter((d) => d.date >= startDate && d.date <= endDate);
  const crawlLast = [...crawl].sort((a, b) => toDate(a.Date).localeCompare(toDate(b.Date))).pop() || {};

  const payload = {
    source: "Bing Webmaster API",
    property: SITE,
    note: "GSC 不可用期间的搜索信号源；结构对齐 GSC 导出。AvgImpressionPosition 为曝光加权平均，-1 视为无排名。",
    startDate,
    endDate,
    fetchedAt: new Date().toISOString(),
    totals: {
      impressions: dailyWin.reduce((s, d) => s + (d.impressions || 0), 0),
      clicks: dailyWin.reduce((s, d) => s + (d.clicks || 0), 0),
      queryRows: queries.length,
      pageRows: pages.length,
    },
    queries,
    pages,
    daily: dailyWin,
    crawl: {
      date: toDate(crawlLast.Date),
      inIndex: crawlLast.InIndex ?? null,
      crawledPages: crawlLast.CrawledPages ?? null,
      code2xx: crawlLast.Code2xx ?? null,
      code4xx: crawlLast.Code4xx ?? null,
      code5xx: crawlLast.Code5xx ?? null,
      crawlErrors: crawlLast.CrawlErrors ?? null,
      blockedByRobotsTxt: crawlLast.BlockedByRobotsTxt ?? null,
    },
  };

  console.log(`Bing ${SITE}  窗口 ${startDate} ~ ${endDate}（${WINDOW_DAYS} 天）`);
  console.log(
    `曝光 ${payload.totals.impressions}  点击 ${payload.totals.clicks}  查询词 ${queries.length}  页面 ${pages.length}  收录 ${payload.crawl.inIndex}`
  );
  console.log("\nTop 15 查询词（曝光/点击/位置）:");
  for (const q of queries.slice(0, 15)) {
    console.log(`  ${String(q.impressions).padStart(5)}  ${String(q.clicks).padStart(2)}  pos ${String(q.position ?? "-").padStart(5)}  ${q.keys[0]}`);
  }
  console.log("\nTop 10 页面:");
  for (const p of pages.slice(0, 10)) {
    console.log(`  ${String(p.impressions).padStart(5)}  ${String(p.clicks).padStart(2)}  pos ${String(p.position ?? "-").padStart(5)}  ${p.keys[0].replace("https://zhongsai-steelstructure.com", "")}`);
  }

  if (DRY) return;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outFile = path.join(OUT_DIR, `bing-${endDate.replace(/-/g, "")}.json`);
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2));
  console.log(`\n写入 ${path.relative(ROOT, outFile)}`);
};

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});