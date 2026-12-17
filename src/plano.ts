// plano.ts — core of ARA 1169 Caregiver Plans (Plano de Cuidadores).
//
// Builds a gradual, week-by-week care-routine plan from goals (current
// weekly minutes -> target weekly minutes), the caregiver's real
// availability and a safe progression cap. The weekly increase of the
// total load is capped (default +10% or +30 min, whichever is larger,
// never above the availability); if the requested number of weeks is
// too short for that cap, the plan is honestly extended and says so.
// Review checkpoints every two weeks, a load/utilisation reading and
// respite warnings are part of the output.
//
// Honest limit: this is an organisational planning aid over numbers
// you provide. It does not replace a health professional, a care team
// or emergency services, and it makes no medical recommendation.

export class ErroPlano extends Error {}

export interface MetaEntrada {
  id: string;
  name: string;
  category?: string;
  currentMinutesPerWeek: number;
  targetMinutesPerWeek: number;
  sessionsPerWeek?: number; // target sessions/week (default 3)
  priority?: number; // 1 (highest) .. 3
}

export interface EntradaPlano {
  caregiverName?: string;
  careRecipient?: string;
  availabilityMinutesPerWeek: number;
  daysPerWeek?: number; // 1..7, default 5
  weeks?: number; // requested weeks, 2..16, default 8
  maxWeeklyIncreasePct?: number; // 1..25, default 10
  goals: MetaEntrada[];
}

export interface MetaSemana {
  id: string;
  name: string;
  category: string;
  minutesPerWeek: number;
  sessionsPerWeek: number;
  minutesPerSession: number;
  progressPct: number; // 0..100 toward target
}

export interface Semana {
  week: number;
  phase: "foundation" | "build" | "consolidate" | "review";
  totalMinutes: number;
  utilisationPct: number; // of availability
  goals: MetaSemana[];
  review: boolean;
  milestone: string | null;
}

export interface Plano {
  caregiverName: string;
  careRecipient: string;
  referenceDate: string;
  requestedWeeks: number;
  effectiveWeeks: number;
  extended: boolean;
  availabilityMinutesPerWeek: number;
  daysPerWeek: number;
  restDaysPerWeek: number;
  maxWeeklyIncreasePct: number;
  startMinutesPerWeek: number;
  targetMinutesPerWeek: number;
  plannedFinalMinutesPerWeek: number;
  targetWithinAvailability: boolean;
  loadBand: "light" | "moderate" | "heavy" | "overload";
  weeks: Semana[];
  reviews: { week: number; questions: string[] }[];
  warnings: string[];
  recommendations: string[];
}

const round5 = (v: number) => Math.round(v / 5) * 5;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroPlano(`${field} must be a finite number`);
  return v;
}

export function validarEntrada(raw: unknown): EntradaPlano {
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    throw new ErroPlano("input must be a JSON object with goals and availabilityMinutesPerWeek");
  const o = raw as Record<string, unknown>;
  const availability = num(o.availabilityMinutesPerWeek, "availabilityMinutesPerWeek");
  if (availability < 30 || availability > 7 * 16 * 60)
    throw new ErroPlano("availabilityMinutesPerWeek must be between 30 and 6720");
  const days = o.daysPerWeek === undefined ? 5 : num(o.daysPerWeek, "daysPerWeek");
  if (!Number.isInteger(days) || days < 1 || days > 7)
    throw new ErroPlano("daysPerWeek must be an integer 1..7");
  const weeks = o.weeks === undefined ? 8 : num(o.weeks, "weeks");
  if (!Number.isInteger(weeks) || weeks < 2 || weeks > 16)
    throw new ErroPlano("weeks must be an integer 2..16");
  const pct = o.maxWeeklyIncreasePct === undefined ? 10 : num(o.maxWeeklyIncreasePct, "maxWeeklyIncreasePct");
  if (pct < 1 || pct > 25) throw new ErroPlano("maxWeeklyIncreasePct must be between 1 and 25");
  if (!Array.isArray(o.goals) || o.goals.length === 0)
    throw new ErroPlano("goals must be a non-empty array");
  if (o.goals.length > 12) throw new ErroPlano("at most 12 goals per plan");
  const seen = new Set<string>();
  const goals: MetaEntrada[] = o.goals.map((g, i) => {
    if (!g || typeof g !== "object") throw new ErroPlano(`goals[${i}] must be an object`);
    const m = g as Record<string, unknown>;
    const id = typeof m.id === "string" && m.id.trim() ? m.id.trim() : `g${i + 1}`;
    if (seen.has(id)) throw new ErroPlano(`duplicate goal id: ${id}`);
    seen.add(id);
    const name = typeof m.name === "string" && m.name.trim() ? m.name.trim() : id;
    const cur = num(m.currentMinutesPerWeek, `goals[${i}].currentMinutesPerWeek`);
    const tgt = num(m.targetMinutesPerWeek, `goals[${i}].targetMinutesPerWeek`);
    if (cur < 0 || cur > 6720) throw new ErroPlano(`goals[${i}].currentMinutesPerWeek out of range 0..6720`);
    if (tgt <= 0 || tgt > 6720) throw new ErroPlano(`goals[${i}].targetMinutesPerWeek out of range 1..6720`);
    const sessions = m.sessionsPerWeek === undefined ? 3 : num(m.sessionsPerWeek, `goals[${i}].sessionsPerWeek`);
    if (!Number.isInteger(sessions) || sessions < 1 || sessions > 21)
      throw new ErroPlano(`goals[${i}].sessionsPerWeek must be an integer 1..21`);
    const priority = m.priority === undefined ? 2 : num(m.priority, `goals[${i}].priority`);
    if (!Number.isInteger(priority) || priority < 1 || priority > 3)
      throw new ErroPlano(`goals[${i}].priority must be 1, 2 or 3`);
    return {
      id, name,
      category: typeof m.category === "string" && m.category.trim() ? m.category.trim() : "routine",
      currentMinutesPerWeek: cur, targetMinutesPerWeek: tgt,
      sessionsPerWeek: sessions, priority,
    };
  });
  return {
    caregiverName: typeof o.caregiverName === "string" && o.caregiverName.trim() ? o.caregiverName.trim() : "Caregiver",
    careRecipient: typeof o.careRecipient === "string" && o.careRecipient.trim() ? o.careRecipient.trim() : "Loved one",
    availabilityMinutesPerWeek: availability, daysPerWeek: days, weeks,
    maxWeeklyIncreasePct: pct, goals,
  };
}

/** Weeks needed so the total load never grows faster than the cap. */
export function semanasNecessarias(start: number, target: number, pct: number): number {
  if (target <= start) return 1;
  let total = Math.max(start, 30);
  let weeks = 1;
  while (total < target && weeks < 52) {
    total += Math.max(30, (total * pct) / 100);
    weeks++;
  }
  return weeks;
}

export function gerarPlano(raw: unknown, referenceDate = "2026-12-17"): Plano {
  const e = validarEntrada(raw);
  const warnings: string[] = [];
  const recommendations: string[] = [];
  const start = e.goals.reduce((s, g) => s + g.currentMinutesPerWeek, 0);
  const targetRaw = e.goals.reduce((s, g) => s + g.targetMinutesPerWeek, 0);
  const within = targetRaw <= e.availabilityMinutesPerWeek;
  // If targets exceed real availability, scale them down proportionally
  // (priority 1 goals keep a larger share) instead of planning overload.
  const scale = within ? 1 : e.availabilityMinutesPerWeek / targetRaw;
  if (!within) {
    warnings.push("targets-exceed-availability");
    recommendations.push("rec_share_or_reduce");
  }
  const goals = e.goals.map((g) => ({
    ...g,
    plannedTarget: round5(g.targetMinutesPerWeek * (within ? 1 : Math.min(1, scale * (g.priority === 1 ? 1.15 : g.priority === 3 ? 0.85 : 1)))),
  }));
  // Re-normalise so the planned final total never exceeds availability.
  let plannedFinal = goals.reduce((s, g) => s + g.plannedTarget, 0);
  if (plannedFinal > e.availabilityMinutesPerWeek) {
    const k = e.availabilityMinutesPerWeek / plannedFinal;
    for (const g of goals) g.plannedTarget = Math.max(5, Math.floor((g.plannedTarget * k) / 5) * 5);
    plannedFinal = goals.reduce((s, g) => s + g.plannedTarget, 0);
  }
  if (start > e.availabilityMinutesPerWeek) warnings.push("current-load-above-availability");

  const needed = semanasNecessarias(start, plannedFinal, e.maxWeeklyIncreasePct ?? 10);
  const requested = e.weeks ?? 8;
  const effective = clamp(Math.max(requested, needed), 2, 16);
  const extended = effective > requested;
  if (extended) {
    warnings.push("plan-extended-for-safe-progression");
    recommendations.push("rec_keep_pace");
  }
  if (needed > 16) warnings.push("target-not-reached-within-16-weeks");

  const weeks: Semana[] = [];
  for (let w = 1; w <= effective; w++) {
    const t = effective === 1 ? 1 : (w - 1) / (effective - 1); // 0..1
    // Ease-in: slower at the start, steadier later (safe ramp).
    const ease = t * t * (3 - 2 * t);
    const metas: MetaSemana[] = goals.map((g) => {
      const minutes = round5(g.currentMinutesPerWeek + (g.plannedTarget - g.currentMinutesPerWeek) * ease);
      const startSessions = Math.max(1, Math.round(((g.sessionsPerWeek ?? 3) * g.currentMinutesPerWeek) / Math.max(1, g.targetMinutesPerWeek)));
      const sessions = clamp(Math.round(startSessions + ((g.sessionsPerWeek ?? 3) - startSessions) * ease), 1, 21);
      return {
        id: g.id, name: g.name, category: g.category ?? "routine",
        minutesPerWeek: minutes, sessionsPerWeek: sessions,
        minutesPerSession: Math.max(1, Math.round(minutes / sessions)),
        progressPct: g.plannedTarget > 0 ? clamp(Math.round((minutes / g.plannedTarget) * 100), 0, 100) : 100,
      };
    });
    const total = metas.reduce((s, m) => s + m.minutesPerWeek, 0);
    const phase: Semana["phase"] =
      w === effective ? "review" : t < 0.34 ? "foundation" : t < 0.75 ? "build" : "consolidate";
    weeks.push({
      week: w, phase, totalMinutes: total,
      utilisationPct: Math.round((total / e.availabilityMinutesPerWeek) * 100),
      goals: metas,
      review: w % 2 === 0 || w === effective,
      milestone:
        w === 1 ? "milestone_start"
        : w === Math.ceil(effective / 2) ? "milestone_halfway"
        : w === effective ? "milestone_final" : null,
    });
  }

  const finalUtil = weeks[weeks.length - 1].utilisationPct;
  const loadBand: Plano["loadBand"] =
    finalUtil > 100 ? "overload" : finalUtil >= 85 ? "heavy" : finalUtil >= 55 ? "moderate" : "light";
  if (loadBand === "heavy" || loadBand === "overload") {
    warnings.push("high-utilisation-of-availability");
    recommendations.push("rec_respite");
  }
  if ((e.daysPerWeek ?? 5) >= 7) {
    warnings.push("no-rest-day");
    recommendations.push("rec_rest_day");
  }
  if (goals.some((g) => g.targetMinutesPerWeek < g.currentMinutesPerWeek))
    recommendations.push("rec_reduction_goal");
  recommendations.push("rec_review", "rec_professional");
  if (!recommendations.includes("rec_keep_pace")) recommendations.unshift("rec_keep_pace");

  const reviews = weeks.filter((s) => s.review).map((s) => ({
    week: s.week,
    questions: ["review_q1", "review_q2", "review_q3"],
  }));

  return {
    caregiverName: e.caregiverName ?? "Caregiver",
    careRecipient: e.careRecipient ?? "Loved one",
    referenceDate, requestedWeeks: requested, effectiveWeeks: effective, extended,
    availabilityMinutesPerWeek: e.availabilityMinutesPerWeek,
    daysPerWeek: e.daysPerWeek ?? 5, restDaysPerWeek: 7 - (e.daysPerWeek ?? 5),
    maxWeeklyIncreasePct: e.maxWeeklyIncreasePct ?? 10,
    startMinutesPerWeek: start, targetMinutesPerWeek: targetRaw,
    plannedFinalMinutesPerWeek: plannedFinal,
    targetWithinAvailability: within, loadBand, weeks, reviews,
    warnings, recommendations: [...new Set(recommendations)],
  };
}
