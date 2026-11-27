const HOST = "sanctions-screening-api4.p.rapidapi.com";
const KEY = process.env.RAPIDAPI_KEY;
if (!KEY) {
  console.error("Set RAPIDAPI_KEY first (see README).");
  process.exit(1);
}

const headers = { "x-rapidapi-host": HOST, "x-rapidapi-key": KEY, "content-type": "application/json" };
const BASE = `https://${HOST}`;

async function get(path, params = {}) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(params)}`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function post(path, body) {
  const res = await fetch(BASE + path, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const single = await get("/search", { name: "Vladimir Putin", limit: "3" });
console.log(JSON.stringify(single, null, 2).slice(0, 1500));

const batch = await post("/batch", { names: ["Acme Trading LLC", "Jane Smith"], limit: 3 });
for (const block of batch.results) {
  const top = block.matches[0];
  console.log(block.query, "->", top ? `${top.name} (${top.matchScore})` : "no match");
}
