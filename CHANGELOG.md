# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1169 Caregiver Plans (Plano de Cuidadores),
  family 11xx Pessoas, Cuidado & Bem-Estar.
- Gradual week-by-week care plans from goals (current -> target
  weekly minutes), real availability and a safe progression cap
  (+10%/week or +30 min by default): phases, sessions per goal,
  review checkpoints every two weeks, load band, respite and
  rest-day warnings. Targets above availability are scaled down
  (priority-aware), never planned as overload; too-short plans are
  honestly extended.
- CLI: `demo`, `plan <plano.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:11690 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual dark-lime dotted-grid page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (fictional caregiver, 2026-12-17) and chart.
- Honest limit in UI and READMEs: organisational aid only, does not
  replace a health professional or care team.
