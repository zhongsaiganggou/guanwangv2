import fs from 'node:fs';
import path from 'node:path';
const root = 'D:/zhongsai-worktrees/web-growth-01/docs/WEB-GROWTH-01/evidence';
const out = {};
for (const r of ['7d', '28d', '90d']) {
  const g = JSON.parse(fs.readFileSync(path.join(root, `data-${r}/ga4-latest.json`), 'utf8')).data;
  const s = JSON.parse(fs.readFileSync(path.join(root, `data-${r}/gsc-latest.json`), 'utf8')).data;
  const sum = (a, f) => a.reduce((x, y) => x + (y[f] || 0), 0);
  const gs = (p) => {
    const d = g.reports[p];
    return {
      overview: d.overview[0],
      channels: d.channels,
      countries: d.countries.slice(0, 12),
      devices: d.devices,
      landing_pages: d.landing_pages.slice(0, 30),
      landing_leads: d.landing_leads
    };
  };
  const period = {
    ga4: { current: gs('current'), previous: gs('previous'), events: { current: g.events.current, previous: g.events.previous } },
    gsc: {
      current: {
        clicks: sum(s.reports.current.pages, 'clicks'), impressions: sum(s.reports.current.pages, 'impressions'),
        queries: s.reports.current.queries.slice(0, 40), pages: s.reports.current.pages.slice(0, 30),
        countries: s.reports.current.countries.slice(0, 15), devices: s.reports.current.devices
      },
      previous: {
        clicks: sum(s.reports.previous.pages, 'clicks'), impressions: sum(s.reports.previous.pages, 'impressions'),
        queries: s.reports.previous.queries.slice(0, 40), pages: s.reports.previous.pages.slice(0, 30)
      }
    }
  };
  out[r] = period;
}
const s28 = JSON.parse(fs.readFileSync(path.join(root, 'data-28d/gsc-latest.json'), 'utf8')).data.reports.current;
out.opportunities28 = {
  queries_4_10: s28.queries.filter(q => q.position >= 4 && q.position <= 10).sort((a, b) => b.impressions - a.impressions).slice(0, 30),
  queries_11_20: s28.queries.filter(q => q.position > 10 && q.position <= 20).sort((a, b) => b.impressions - a.impressions).slice(0, 30),
  queries_high_imp_low_ctr: s28.queries.filter(q => q.impressions >= 20 && q.ctr < 0.02).sort((a, b) => b.impressions - a.impressions).slice(0, 30),
  pages_high_imp_low_ctr: s28.pages.filter(p => p.impressions >= 100 && p.ctr < 0.03).sort((a, b) => b.impressions - a.impressions).slice(0, 30),
  query_page_top: JSON.parse(fs.readFileSync('D:/中赛钢构官网/zhongsai-website-v2/tools/google-growth-data/reports/gsc-query-page-2026-12-14.json', 'utf8'))
};
fs.writeFileSync(path.join(root, 'data-summary-2026-12-25.json'), JSON.stringify(out, null, 2));
console.log('written');
for (const r of ['7d', '28d', '90d']) {
  const o = out[r];
  console.log(`\n== ${r} ==`);
  console.log('GA4 cur sessions', o.ga4.current.overview.sessions, 'engaged', o.ga4.current.overview.engagedSessions, 'prev', o.ga4.previous.overview.sessions);
  console.log('GA4 channels cur', o.ga4.current.channels.map(c => c.sessionDefaultChannelGroup + ':' + c.sessions).join(', '));
  console.log('GA4 events cur', Object.entries(o.ga4.events.current).map(([k, v]) => k + '=' + v.event_count).join(', '));
  console.log('GA4 events prev', Object.entries(o.ga4.events.previous).map(([k, v]) => k + '=' + v.event_count).join(', '));
  console.log('GSC cur clicks/impr', o.gsc.current.clicks, o.gsc.current.impressions, 'prev', o.gsc.previous.clicks, o.gsc.previous.impressions);
  console.log('GSC countries', o.gsc.current.countries.slice(0, 8).map(c => [c.country, c.clicks, c.impressions, c.position].join('/')).join(' | '));
  console.log('top landing', o.ga4.current.landing_pages.slice(0, 12).map(p => `${p.landingPage}:${p.sessions}/${p.engagedSessions}/${p.eventCount}`).join(' | '));
}
console.log('\nGSC 4-10', out.opportunities28.queries_4_10.map(q => `${q.query}|i${q.impressions}|c${q.clicks}|p${q.position.toFixed(1)}`).join('\n'));
console.log('\nGSC 11-20', out.opportunities28.queries_11_20.map(q => `${q.query}|i${q.impressions}|c${q.clicks}|p${q.position.toFixed(1)}`).join('\n'));
console.log('\nGSC pages high imp low ctr', out.opportunities28.pages_high_imp_low_ctr.map(p => `${p.page.replace('https://zhongsai-steelstructure.com','')}|i${p.impressions}|c${p.clicks}|p${p.position.toFixed(1)}`).join('\n'));
console.log('\nTop pages 28', s28.pages.slice(0, 20).map(p => `${p.page.replace('https://zhongsai-steelstructure.com','')}|i${p.impressions}|c${p.clicks}|p${p.position.toFixed(1)}`).join('\n'));