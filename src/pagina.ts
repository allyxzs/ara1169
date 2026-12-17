// pagina.ts — trilingual caregiver-plan page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Identity: dark lime over a dotted grid, ascending "steps" hero.

export const DICIONARIOS = {
  en: {
    title: "Caregiver Plans",
    subtitle: "A gentle staircase for care routines: small weekly steps from where you are to where you want to be.",
    badge: "Gradual plan · local only",
    now: "Now", planned: "Planned", availability: "Your availability",
    weeks: "Weeks", restDays: "Rest days / week", loadBand: "Final load",
    perWeek: "/week", steps: "The staircase, week by week",
    week: "Week", review: "review", utilisation: "of availability",
    goalsFinal: "Goals in the final week", sessions: "sessions",
    reviews: "Review checkpoints", warnings: "Warnings", noWarnings: "No warnings — the pace looks sustainable.",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo plan",
    buildTitle: "Build your own plan",
    buildHint: "Describe one goal and your real availability; nothing leaves this machine.",
    fGoal: "Goal name", fCurrent: "Current (min/week)", fTarget: "Target (min/week)",
    fSessions: "Sessions/week at target", fAvailability: "Availability (min/week)",
    fDays: "Days/week you can care", fWeeks: "Weeks",
    build: "Build my plan", result: "Your plan",
    error: "Could not build the plan. Check the values and try again.",
    loading: "Loading the demo plan…",
    phase_foundation: "Foundation", phase_build: "Build", phase_consolidate: "Consolidate", phase_review: "Review",
    band_light: "Light", band_moderate: "Moderate", band_heavy: "Heavy", band_overload: "Overload",
    milestone_start: "Start gently", milestone_halfway: "Halfway — check in", milestone_final: "Arrive and review",
    warn_targets: "Targets exceed your availability, so they were scaled down instead of planning overload.",
    warn_current: "Your current load already exceeds the availability you declared.",
    warn_extended: "The plan was extended so the weekly increase stays within the safe cap.",
    warn_16: "The target is not reached within 16 weeks at this pace — consider sharing tasks.",
    warn_high: "The final load uses almost all your availability.",
    warn_rest: "No rest day in the week — that pace rarely lasts.",
    rec_keep_pace: "Keep the pace: small steps you can repeat beat big jumps.",
    rec_share_or_reduce: "Share tasks with family or services, or reduce the targets.",
    rec_respite: "Plan respite: someone to cover you before you are exhausted.",
    rec_rest_day: "Protect at least one rest day per week.",
    rec_reduction_goal: "A goal below the current level is fine — easing off is also progress.",
    rec_review: "Use the review checkpoints to adjust, not to judge yourself.",
    rec_professional: "Talk to a health professional or care team about the routine.",
    review_q1: "What felt sustainable this fortnight?",
    review_q2: "What cost more energy than expected?",
    review_q3: "What should change in the next two weeks?",
    limits: "Honest limits: this is an organisational planning aid over numbers you provide. It does not replace a health professional, a care team or emergency services, and the demo caregiver is fictional.",
    footer: "ARA 1169 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Plano de Cuidadores",
    subtitle: "Uma escadinha suave para a rotina de cuidado: pequenos degraus semanais de onde você está até onde quer chegar.",
    badge: "Plano gradual · só local",
    now: "Hoje", planned: "Planejado", availability: "Sua disponibilidade",
    weeks: "Semanas", restDays: "Dias de descanso / semana", loadBand: "Carga final",
    perWeek: "/semana", steps: "A escadinha, semana a semana",
    week: "Semana", review: "revisão", utilisation: "da disponibilidade",
    goalsFinal: "Metas na semana final", sessions: "sessões",
    reviews: "Pontos de revisão", warnings: "Avisos", noWarnings: "Sem avisos — o ritmo parece sustentável.",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar plano da demo",
    buildTitle: "Monte o seu plano",
    buildHint: "Descreva uma meta e sua disponibilidade real; nada sai desta máquina.",
    fGoal: "Nome da meta", fCurrent: "Atual (min/semana)", fTarget: "Meta (min/semana)",
    fSessions: "Sessões/semana na meta", fAvailability: "Disponibilidade (min/semana)",
    fDays: "Dias/semana em que você pode cuidar", fWeeks: "Semanas",
    build: "Montar meu plano", result: "Seu plano",
    error: "Não foi possível montar o plano. Confira os valores e tente de novo.",
    loading: "Carregando o plano da demo…",
    phase_foundation: "Fundação", phase_build: "Construção", phase_consolidate: "Consolidação", phase_review: "Revisão",
    band_light: "Leve", band_moderate: "Moderada", band_heavy: "Pesada", band_overload: "Sobrecarga",
    milestone_start: "Comece com calma", milestone_halfway: "Metade do caminho — confira", milestone_final: "Chegue e revise",
    warn_targets: "As metas passam da sua disponibilidade, então foram reduzidas em vez de planejar sobrecarga.",
    warn_current: "Sua carga atual já passa da disponibilidade declarada.",
    warn_extended: "O plano foi estendido para o aumento semanal ficar dentro do teto seguro.",
    warn_16: "A meta não é alcançada em 16 semanas nesse ritmo — considere dividir tarefas.",
    warn_high: "A carga final usa quase toda a sua disponibilidade.",
    warn_rest: "Nenhum dia de descanso na semana — esse ritmo raramente dura.",
    rec_keep_pace: "Mantenha o ritmo: degraus pequenos e repetíveis vencem saltos grandes.",
    rec_share_or_reduce: "Divida tarefas com a família ou serviços, ou reduza as metas.",
    rec_respite: "Planeje respiro: alguém para cobrir você antes da exaustão.",
    rec_rest_day: "Proteja pelo menos um dia de descanso por semana.",
    rec_reduction_goal: "Meta abaixo do nível atual tudo bem — aliviar também é progresso.",
    rec_review: "Use as revisões para ajustar, não para se julgar.",
    rec_professional: "Converse com um profissional de saúde ou equipe de cuidado sobre a rotina.",
    review_q1: "O que foi sustentável nesta quinzena?",
    review_q2: "O que custou mais energia do que o esperado?",
    review_q3: "O que deve mudar nas próximas duas semanas?",
    limits: "Limites honestos: isto é um apoio de organização sobre números que você fornece. Não substitui profissional de saúde, equipe de cuidado nem serviços de emergência, e a cuidadora da demo é fictícia.",
    footer: "ARA 1169 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Plan de Cuidadores",
    subtitle: "Una escalerita suave para la rutina de cuidado: pequeños peldaños semanales desde donde estás hasta donde quieres llegar.",
    badge: "Plan gradual · solo local",
    now: "Hoy", planned: "Planificado", availability: "Tu disponibilidad",
    weeks: "Semanas", restDays: "Días de descanso / semana", loadBand: "Carga final",
    perWeek: "/semana", steps: "La escalerita, semana a semana",
    week: "Semana", review: "revisión", utilisation: "de la disponibilidad",
    goalsFinal: "Metas en la semana final", sessions: "sesiones",
    reviews: "Puntos de revisión", warnings: "Avisos", noWarnings: "Sin avisos: el ritmo parece sostenible.",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar el plan de la demo",
    buildTitle: "Arma tu propio plan",
    buildHint: "Describe una meta y tu disponibilidad real; nada sale de esta máquina.",
    fGoal: "Nombre de la meta", fCurrent: "Actual (min/semana)", fTarget: "Meta (min/semana)",
    fSessions: "Sesiones/semana en la meta", fAvailability: "Disponibilidad (min/semana)",
    fDays: "Días/semana en que puedes cuidar", fWeeks: "Semanas",
    build: "Armar mi plan", result: "Tu plan",
    error: "No se pudo armar el plan. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando el plan de la demo…",
    phase_foundation: "Fundación", phase_build: "Construcción", phase_consolidate: "Consolidación", phase_review: "Revisión",
    band_light: "Ligera", band_moderate: "Moderada", band_heavy: "Pesada", band_overload: "Sobrecarga",
    milestone_start: "Empieza con calma", milestone_halfway: "Mitad del camino: revisa", milestone_final: "Llega y revisa",
    warn_targets: "Las metas superan tu disponibilidad, así que se redujeron en vez de planificar sobrecarga.",
    warn_current: "Tu carga actual ya supera la disponibilidad declarada.",
    warn_extended: "El plan se extendió para que el aumento semanal quede dentro del tope seguro.",
    warn_16: "La meta no se alcanza en 16 semanas a este ritmo: considera compartir tareas.",
    warn_high: "La carga final usa casi toda tu disponibilidad.",
    warn_rest: "Ningún día de descanso en la semana: ese ritmo rara vez dura.",
    rec_keep_pace: "Mantén el ritmo: peldaños pequeños y repetibles vencen a los saltos grandes.",
    rec_share_or_reduce: "Comparte tareas con la familia o servicios, o reduce las metas.",
    rec_respite: "Planifica respiro: alguien que te cubra antes del agotamiento.",
    rec_rest_day: "Protege al menos un día de descanso por semana.",
    rec_reduction_goal: "Una meta por debajo del nivel actual está bien: aliviar también es progreso.",
    rec_review: "Usa las revisiones para ajustar, no para juzgarte.",
    rec_professional: "Habla con un profesional de salud o equipo de cuidado sobre la rutina.",
    review_q1: "¿Qué fue sostenible en esta quincena?",
    review_q2: "¿Qué costó más energía de lo esperado?",
    review_q3: "¿Qué debería cambiar en las próximas dos semanas?",
    limits: "Límites honestos: esto es un apoyo de organización sobre números que tú proporcionas. No reemplaza a un profesional de salud, un equipo de cuidado ni los servicios de emergencia, y la cuidadora de la demo es ficticia.",
    footer: "ARA 1169 · corre solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1169 · Caregiver Plans</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#ecfccb;
    background:#0c1405 radial-gradient(circle,#2c4413 1.6px,transparent 1.7px);background-size:26px 26px;min-height:100vh}
  .wrap{max-width:1080px;margin:0 auto;padding:28px 18px 48px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  h1{font-size:clamp(30px,5vw,46px);margin:4px 0 6px;letter-spacing:-.02em}
  h1 .n{color:#a3e635}
  .sub{color:#b7cf92;max-width:620px;line-height:1.5;margin:0}
  .pill{display:inline-block;padding:5px 13px;border:1px solid #4d7c0f;border-radius:999px;
    color:#bef264;background:rgba(132,204,22,.10);font-size:13px;font-weight:600}
  .langs{display:flex;gap:6px;flex-wrap:wrap}
  .langs button{cursor:pointer;border:1px solid #3f6212;background:rgba(20,32,8,.72);color:#d9f99d;
    border-radius:999px;padding:7px 16px;font-weight:700;font-size:14px}
  .langs button.on{background:#a3e635;color:#16240a;border-color:#a3e635;box-shadow:0 0 18px rgba(163,230,53,.45)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:24px 0}
  .card{background:linear-gradient(160deg,rgba(38,58,16,.78),rgba(16,26,7,.82));border:1px solid rgba(163,230,53,.22);
    border-radius:20px;padding:18px;backdrop-filter:blur(8px);box-shadow:0 14px 34px rgba(0,0,0,.35)}
  .card .lab{color:#9db877;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
  .card .big{font-size:clamp(28px,4vw,40px);font-weight:800;line-height:1.1;margin-top:4px}
  .card .big small{font-size:15px;color:#9db877;font-weight:600}
  h2{font-size:20px;margin:26px 0 12px}
  .steps{display:flex;align-items:flex-end;gap:8px;overflow-x:auto;padding:14px 4px 4px}
  .step{flex:1 0 74px;text-align:center}
  .step .bar{margin:0 auto;width:78%;border-radius:12px 12px 5px 5px;
    background:linear-gradient(180deg,#bef264,#65a30d);box-shadow:0 0 16px rgba(163,230,53,.28)}
  .step.rev .bar{background:linear-gradient(180deg,#ecfccb,#a3e635)}
  .step .v{font-weight:800;margin-bottom:6px}
  .step .w{color:#d9f99d;font-size:13px;margin-top:8px;font-weight:700}
  .step .p{color:#8aa869;font-size:11.5px;line-height:1.35}
  .tag{display:inline-block;margin-top:4px;padding:2px 9px;border-radius:999px;background:rgba(250,204,21,.16);
    color:#fde68a;font-size:11px;font-weight:700}
  ul{margin:8px 0;padding-left:20px;line-height:1.65;color:#dcebC2}
  .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
  form{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
  label{font-size:13px;color:#b7cf92;display:flex;flex-direction:column;gap:5px}
  input{background:rgba(10,18,4,.85);border:1px solid #3f6212;border-radius:12px;color:#ecfccb;
    padding:10px 12px;font-size:15px;width:100%}
  .btn{cursor:pointer;border:0;border-radius:999px;padding:12px 24px;font-weight:800;font-size:15px;
    background:linear-gradient(90deg,#a3e635,#65a30d);color:#16240a;box-shadow:0 0 20px rgba(163,230,53,.35)}
  .btn.ghost{background:transparent;border:1px solid #4d7c0f;color:#bef264;box-shadow:none}
  .row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:14px}
  .goal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding:10px 0;border-bottom:1px solid rgba(163,230,53,.14)}
  .goal b{color:#f7fee7}.goal span{color:#b7cf92}
  .limits{margin-top:26px;border:1px solid rgba(250,204,21,.4);background:rgba(66,52,4,.35);
    border-radius:16px;padding:15px 18px;color:#fef3c7;line-height:1.55}
  footer{color:#7d9b5a;font-size:13px;margin-top:18px}
  .err{color:#fca5a5;font-weight:600}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="pill" data-i18n="badge"></span>
      <h1><span class="n">ARA 1169</span> · <span data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="grid" id="cards"><p data-i18n="loading"></p></section>

  <h2 data-i18n="steps"></h2>
  <section class="card"><div class="steps" id="steps"></div></section>

  <div class="cols">
    <section class="card"><h2 data-i18n="goalsFinal"></h2><div id="goals"></div></section>
    <section class="card"><h2 data-i18n="warnings"></h2><div id="warnings"></div>
      <h2 data-i18n="recommendations"></h2><ul id="recs"></ul></section>
    <section class="card"><h2 data-i18n="reviews"></h2><div id="reviews"></div></section>
  </div>

  <h2 data-i18n="buildTitle"></h2>
  <section class="card">
    <p class="sub" data-i18n="buildHint"></p>
    <form id="form">
      <label><span data-i18n="fGoal"></span><input id="fGoal" value="Morning walks together"></label>
      <label><span data-i18n="fCurrent"></span><input id="fCurrent" type="number" min="0" value="60"></label>
      <label><span data-i18n="fTarget"></span><input id="fTarget" type="number" min="1" value="150"></label>
      <label><span data-i18n="fSessions"></span><input id="fSessions" type="number" min="1" max="21" value="5"></label>
      <label><span data-i18n="fAvailability"></span><input id="fAvailability" type="number" min="30" value="600"></label>
      <label><span data-i18n="fDays"></span><input id="fDays" type="number" min="1" max="7" value="5"></label>
      <label><span data-i18n="fWeeks"></span><input id="fWeeks" type="number" min="2" max="16" value="8"></label>
    </form>
    <div class="row">
      <button class="btn" id="build" type="button" data-i18n="build"></button>
      <button class="btn ghost" id="demo" type="button" data-i18n="loadDemo"></button>
      <span class="err" id="err"></span>
    </div>
  </section>

  <div class="limits" data-i18n="limits"></div>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const D = JSON.parse(document.getElementById("i18n-data").textContent);
let lang = localStorage.getItem("ara1169-lang") || "en";
if (!D[lang]) lang = "en";
let plan = null;
const t = (k) => D[lang][k] || k;
const hm = (m) => Math.floor(m/60) + "h" + String(m%60).padStart(2,"0");
const warnKey = {"targets-exceed-availability":"warn_targets","current-load-above-availability":"warn_current",
  "plan-extended-for-safe-progression":"warn_extended","target-not-reached-within-16-weeks":"warn_16",
  "high-utilisation-of-availability":"warn_high","no-rest-day":"warn_rest"};
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  if (!plan) return;
  const card = (lab, big, small) => '<div class="card"><div class="lab">'+lab+'</div><div class="big">'+big+
    (small ? ' <small>'+small+'</small>' : '')+'</div></div>';
  document.getElementById("cards").innerHTML =
    card(t("now"), hm(plan.startMinutesPerWeek), t("perWeek")) +
    card(t("planned"), hm(plan.plannedFinalMinutesPerWeek), t("perWeek")) +
    card(t("availability"), hm(plan.availabilityMinutesPerWeek), t("perWeek")) +
    card(t("weeks"), plan.effectiveWeeks, "") +
    card(t("restDays"), plan.restDaysPerWeek, "") +
    card(t("loadBand"), t("band_" + plan.loadBand), "");
  const max = Math.max(plan.availabilityMinutesPerWeek, ...plan.weeks.map(s => s.totalMinutes));
  document.getElementById("steps").innerHTML = plan.weeks.map(s =>
    '<div class="step' + (s.review ? " rev" : "") + '"><div class="v">' + hm(s.totalMinutes) + '</div>' +
    '<div class="bar" style="height:' + Math.max(26, Math.round(190 * s.totalMinutes / max)) + 'px"></div>' +
    '<div class="w">' + t("week") + " " + s.week + '</div><div class="p">' + t("phase_" + s.phase) +
    "<br>" + s.utilisationPct + "% " + t("utilisation") + "</div>" +
    (s.milestone ? '<span class="tag">' + t(s.milestone) + "</span>" : "") +
    (s.review ? '<div class="p">● ' + t("review") + "</div>" : "") + "</div>").join("");
  const fin = plan.weeks[plan.weeks.length - 1];
  document.getElementById("goals").innerHTML = fin.goals.map(g =>
    '<div class="goal"><b>' + g.name + '</b><span>' + hm(g.minutesPerWeek) + t("perWeek") +
    " · " + g.sessionsPerWeek + " " + t("sessions") + " · ~" + g.minutesPerSession + " min</span></div>").join("");
  document.getElementById("warnings").innerHTML = plan.warnings.length
    ? "<ul>" + plan.warnings.map(w => "<li>" + t(warnKey[w] || w) + "</li>").join("") + "</ul>"
    : "<p>" + t("noWarnings") + "</p>";
  document.getElementById("recs").innerHTML = plan.recommendations.map(r => "<li>" + t(r) + "</li>").join("");
  document.getElementById("reviews").innerHTML = plan.reviews.map(r =>
    '<div class="goal"><b>' + t("week") + " " + r.week + '</b></div><ul>' +
    r.questions.map(q => "<li>" + t(q) + "</li>").join("") + "</ul>").join("");
}
async function loadDemo(){
  const r = await fetch("/api/demo"); plan = await r.json();
  document.getElementById("err").textContent = ""; render();
}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; localStorage.setItem("ara1169-lang", lang); render();
}));
document.getElementById("demo").addEventListener("click", loadDemo);
document.getElementById("build").addEventListener("click", async () => {
  const v = (id) => Number(document.getElementById(id).value);
  const body = { availabilityMinutesPerWeek: v("fAvailability"), daysPerWeek: v("fDays"), weeks: v("fWeeks"),
    goals: [{ id: "goal", name: document.getElementById("fGoal").value || "Goal",
      currentMinutesPerWeek: v("fCurrent"), targetMinutesPerWeek: v("fTarget"), sessionsPerWeek: v("fSessions") }] };
  try {
    const r = await fetch("/api/plan", { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify(body) });
    if (!r.ok) throw new Error("bad");
    plan = await r.json(); document.getElementById("err").textContent = ""; render();
  } catch (e) { document.getElementById("err").textContent = t("error"); }
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
