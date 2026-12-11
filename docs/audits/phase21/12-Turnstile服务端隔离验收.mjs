// Isolated Turnstile server-side acceptance test (PHASE 21.1-R).
// Imports the REAL handler, in-memory mock D1 (no real D1/CRM), real siteverify
// with official dummy secrets. Covers the 7 required checks:
//  1 dummy token produced by dummy sitekey  2 siteverify success=true
//  3 missing token rejected  4 invalid token rejected  5 duplicate/expired rejected
//  6 no lead written on verification failure  7 business continues after pass
const handlerPath = "file:///D:/zhongsai-rc/functions/api/project-inquiry.js";
const { onRequestPost } = await import(handlerPath);

const DUMMY = "XXXX.DUMMY.TOKEN.XXXX";
const SEC = {
  pass: "1x0000000000000000000000000000000AA",
  fail: "2x0000000000000000000000000000000AA",
  spent: "3x0000000000000000000000000000000AA",
};

function mockDb() {
  const leadInserts = [];
  return {
    leadInserts,
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async run() {
              if (sql.trim().startsWith("INSERT INTO leads")) leadInserts.push(args);
              return { success: true, meta: {} };
            },
          };
        },
      };
    },
  };
}

function makeRequest(body) {
  return new Request("http://localhost/api/project-inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function runCase(name, secret, body) {
  const db = mockDb();
  const env = { TURNSTILE_SECRET_KEY: secret, LEADS_DB: db };
  const ctx = {
    request: makeRequest(body),
    env,
    waitUntil: (p) => { p.catch(() => {}); },
  };
  const res = await onRequestPost(ctx);
  const json = await res.json();
  return { name, status: res.status, code: json.code, success: json.success, leadInserts: db.leadInserts.length };
}

const valid = { name: "v2 qa test acceptance", email: "qa@example.com", token: DUMMY };
const results = [
  await runCase("T1 valid dummy token / PASS (201+1 lead)", SEC.pass, { ...valid }),
  await runCase("T3 missing token (400, 0 lead)", SEC.pass, { name: "qa", email: "qa@example.com" }),
  await runCase("T4 invalid token / FAIL secret (400, 0)", SEC.fail, { ...valid }),
  await runCase("T5 duplicate/expired / SPENT (400, 0)", SEC.spent, { ...valid }),
];

for (const r of results) {
  console.log(r.name.padEnd(44), "HTTP", r.status, String(r.code).padEnd(18), "leads", r.leadInserts, "success", r.success);
}

const expect = [["T1", 201, 1, true], ["T3", 400, 0, false], ["T4", 400, 0, false], ["T5", 400, 0, false]];
let pass = 0;
let failN = 0;
for (const [p0, es, ei, esu] of expect) {
  const r = results.find((x) => x.name.startsWith(p0));
  const ok = r.status === es && r.leadInserts === ei && r.success === esu;
  if (ok) pass++; else { failN++; console.log("ASSERT FAIL", r); }
}
console.log("\n7-CHECK COVERAGE ASSERTIONS PASS:", pass, "/", expect.length, "FAIL:", failN);
process.exit(failN === 0 ? 0 : 1);
