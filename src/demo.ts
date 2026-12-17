// demo.ts — deterministic offline demo: a fictional caregiver, fixed date.
import { gerarPlano } from "./plano.ts";
import type { EntradaPlano, Plano } from "./plano.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const ENTRADA_DEMO: EntradaPlano = {
  caregiverName: "Marina (fictional)",
  careRecipient: "her father (fictional)",
  availabilityMinutesPerWeek: 660,
  daysPerWeek: 5,
  weeks: 10,
  maxWeeklyIncreasePct: 10,
  goals: [
    { id: "walks", name: "Morning walks together", category: "mobility", currentMinutesPerWeek: 60, targetMinutesPerWeek: 150, sessionsPerWeek: 5, priority: 1 },
    { id: "meals", name: "Shared meals and hydration", category: "meals", currentMinutesPerWeek: 90, targetMinutesPerWeek: 180, sessionsPerWeek: 6, priority: 1 },
    { id: "meds", name: "Medication routine check-ins", category: "routine", currentMinutesPerWeek: 35, targetMinutesPerWeek: 70, sessionsPerWeek: 7, priority: 1 },
    { id: "social", name: "Social visits and calls", category: "social", currentMinutesPerWeek: 30, targetMinutesPerWeek: 90, sessionsPerWeek: 3, priority: 2 },
    { id: "admin", name: "Appointments and paperwork", category: "admin", currentMinutesPerWeek: 20, targetMinutesPerWeek: 45, sessionsPerWeek: 2, priority: 3 },
  ],
};

export function executarDemo(): Plano {
  return gerarPlano(ENTRADA_DEMO, DATA_REFERENCIA);
}

const hm = (min: number) => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`;

export function relatorioDemo(p: Plano = executarDemo(), titulo = "demo (fictional caregiver)"): string {
  const lines = [
    `ARA 1169 Caregiver Plans — ${titulo} (${p.referenceDate})`,
    `Caregiver: ${p.caregiverName} · Caring for: ${p.careRecipient}`,
    `Availability: ${hm(p.availabilityMinutesPerWeek)}/week over ${p.daysPerWeek} days (${p.restDaysPerWeek} rest day(s))`,
    `Load: ${hm(p.startMinutesPerWeek)}/week now -> ${hm(p.plannedFinalMinutesPerWeek)}/week planned ` +
      `(target ${hm(p.targetMinutesPerWeek)}, within availability: ${p.targetWithinAvailability ? "yes" : "no"})`,
    `Weeks: ${p.effectiveWeeks} (requested ${p.requestedWeeks}${p.extended ? ", extended for a safe pace" : ""}) · ` +
      `max increase ${p.maxWeeklyIncreasePct}%/week · final load band: ${p.loadBand}`,
    "",
    "Week by week (total · % of availability · phase):",
    ...p.weeks.map((s) =>
      `  week ${String(s.week).padStart(2)}  ${hm(s.totalMinutes).padStart(6)}  ${String(s.utilisationPct).padStart(3)}%  ` +
      `${s.phase.padEnd(12)}${s.review ? " review" : ""}${s.milestone ? ` · ${s.milestone}` : ""}`),
    "",
    `Final week goals:`,
    ...p.weeks[p.weeks.length - 1].goals.map((g) =>
      `  ${g.name.padEnd(34)} ${hm(g.minutesPerWeek)}/week in ${g.sessionsPerWeek} session(s) of ~${g.minutesPerSession} min`),
    "",
    `Reviews at weeks: ${p.reviews.map((r) => r.week).join(", ")}`,
    `Warnings: ${p.warnings.length ? p.warnings.join(", ") : "none"}`,
    `Recommendations: ${p.recommendations.join(", ")}`,
    "",
    "Note: an organisational planning aid over numbers you provide",
    "(fictional in the demo). It does not replace a health",
    "professional, a care team or emergency services.",
  ];
  return lines.join("\n") + "\n";
}
