import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1169", porta: 11690 });
});

test("GET /api/demo returns the fictional gradual plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.effectiveWeeks, 10);
  assert.equal(d.weeks.length, 10);
  assert.ok(d.plannedFinalMinutesPerWeek > d.startMinutesPerWeek);
});

test("POST /api/plan builds a plan from user goals", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ availabilityMinutesPerWeek: 600, weeks: 6,
      goals: [{ id: "w", name: "Walks", currentMinutesPerWeek: 60, targetMinutesPerWeek: 150, sessionsPerWeek: 5 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.weeks.at(-1).goals[0].minutesPerWeek, 150);
});

test("POST /api/plan rejects invalid JSON and invalid input", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ availabilityMinutesPerWeek: 600, goals: [] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1169"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
