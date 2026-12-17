import { test } from "node:test";
import assert from "node:assert/strict";
import { gerarPlano, semanasNecessarias, ErroPlano } from "../src/plano.ts";
import { executarDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo is deterministic and ramps gradually to the target", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.effectiveWeeks, 10);
  assert.equal(a.startMinutesPerWeek, 235);
  assert.equal(a.plannedFinalMinutesPerWeek, 535);
  assert.equal(a.targetWithinAvailability, true);
  for (let i = 1; i < a.weeks.length; i++)
    assert.ok(a.weeks[i].totalMinutes >= a.weeks[i - 1].totalMinutes, "monotonic ramp");
  assert.equal(a.weeks[0].totalMinutes, 235);
  assert.equal(a.weeks.at(-1)!.totalMinutes, 535);
  assert.deepEqual(a.reviews.map((r) => r.week), [2, 4, 6, 8, 10]);
  assert.equal(a.restDaysPerWeek, 2);
});

test("weekly increase respects the safe cap (extension when needed)", () => {
  const p = gerarPlano({
    availabilityMinutesPerWeek: 900, weeks: 2, maxWeeklyIncreasePct: 10,
    goals: [{ id: "g", name: "G", currentMinutesPerWeek: 100, targetMinutesPerWeek: 400 }],
  });
  assert.ok(p.effectiveWeeks > 2 && p.extended);
  assert.ok(p.warnings.includes("plan-extended-for-safe-progression"));
  for (let i = 1; i < p.weeks.length; i++) {
    const prev = p.weeks[i - 1].totalMinutes, cur = p.weeks[i].totalMinutes;
    assert.ok(cur - prev <= Math.max(30, prev * 0.1) + 15, `week ${i + 1} jump ${cur - prev}`);
  }
  assert.equal(semanasNecessarias(100, 100, 10), 1);
  assert.ok(semanasNecessarias(100, 400, 10) > 5);
});

test("targets above availability are scaled down, never overload", () => {
  const p = gerarPlano({
    availabilityMinutesPerWeek: 300, daysPerWeek: 7,
    goals: [
      { id: "a", name: "A", currentMinutesPerWeek: 100, targetMinutesPerWeek: 400, priority: 1 },
      { id: "b", name: "B", currentMinutesPerWeek: 50, targetMinutesPerWeek: 200, priority: 3 },
    ],
  });
  assert.equal(p.targetWithinAvailability, false);
  assert.ok(p.plannedFinalMinutesPerWeek <= 300);
  assert.ok(p.warnings.includes("targets-exceed-availability"));
  assert.ok(p.warnings.includes("no-rest-day"));
  assert.ok(p.recommendations.includes("rec_rest_day"));
  // priority-1 goal keeps a larger share of its target than priority-3
  const fin = p.weeks.at(-1)!.goals;
  assert.ok(fin[0].minutesPerWeek / 400 > fin[1].minutesPerWeek / 200);
});

test("sessions and minutes-per-session interpolate toward the target", () => {
  const p = gerarPlano({
    availabilityMinutesPerWeek: 600, weeks: 6,
    goals: [{ id: "w", name: "Walks", currentMinutesPerWeek: 60, targetMinutesPerWeek: 150, sessionsPerWeek: 5 }],
  });
  const first = p.weeks[0].goals[0], last = p.weeks.at(-1)!.goals[0];
  assert.equal(last.sessionsPerWeek, 5);
  assert.equal(last.minutesPerSession, 30);
  assert.ok(first.sessionsPerWeek < 5);
  assert.equal(last.progressPct, 100);
});

test("invalid inputs are rejected with ErroPlano", () => {
  assert.throws(() => gerarPlano(null), ErroPlano);
  assert.throws(() => gerarPlano({ availabilityMinutesPerWeek: 600, goals: [] }), ErroPlano);
  assert.throws(() => gerarPlano({ availabilityMinutesPerWeek: 10, goals: [{ id: "x", name: "X", currentMinutesPerWeek: 0, targetMinutesPerWeek: 60 }] }), ErroPlano);
  assert.throws(() => gerarPlano({ availabilityMinutesPerWeek: 600, weeks: 99, goals: [{ id: "x", name: "X", currentMinutesPerWeek: 0, targetMinutesPerWeek: 60 }] }), ErroPlano);
  assert.throws(() => gerarPlano({ availabilityMinutesPerWeek: 600, goals: [
    { id: "x", name: "X", currentMinutesPerWeek: 0, targetMinutesPerWeek: 60 },
    { id: "x", name: "Y", currentMinutesPerWeek: 0, targetMinutesPerWeek: 60 }] }), ErroPlano);
});

test("chart is deterministic SVG with the dotted grid", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("ARA 1169"));
  assert.ok((svg.match(/<circle/g) ?? []).length > 100, "dotted grid");
});
