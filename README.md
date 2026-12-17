# ARA 1169 · Caregiver Plans

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1169 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1169 logo" width="96">

> A gentle staircase for care routines: small weekly steps from where
> you are to where you want to be — never a jump into overload.

ARA 1169 (Plano de Cuidadores) is a **local and private** agent from
the ARA family (11xx People, Care & Well-Being). It builds gradual,
week-by-week plans for caregivers from care goals, your real
availability and a safe progression cap. Everything runs on your
machine: no account, no telemetry, no external network, zero
dependencies (TypeScript on Node 22+, native type stripping).

> ⚠️ **Honest health disclaimer:** this is an organisational planning
> aid over numbers you provide. It **does not replace a health
> professional**, a care team or emergency services, and it makes no
> medical recommendation. The demo caregiver is fictional.

## What it does

- **Goals with a ramp**: each goal goes from current weekly minutes
  to a target (walks, meals, medication check-ins, social visits,
  paperwork…), with sessions per week interpolated along the way.
- **Safe progression cap**: the total load grows at most
  `maxWeeklyIncreasePct` per week (default +10%, or +30 min,
  whichever is larger). If the requested weeks are too short for
  that pace, the plan is **honestly extended** and says so.
- **Availability is a hard ceiling**: if targets exceed your real
  availability, they are scaled down (priority-1 goals keep a
  larger share) instead of planning overload.
- **Phases and reviews**: foundation → build → consolidate → review,
  milestones at start/halfway/end, and review checkpoints every two
  weeks with three reflection questions.
- **Caregiver load reading**: final utilisation of your availability
  (light / moderate / heavy / overload), rest-day check, respite and
  task-sharing recommendations when the load is high.

## Demo (deterministic, offline, fictional)

```text
$ ./bin/ara1169 demo
ARA 1169 Caregiver Plans — demo (fictional caregiver) (2026-12-17)
Caregiver: Marina (fictional) · Caring for: her father (fictional)
Availability: 11h00/week over 5 days (2 rest day(s))
Load: 3h55/week now -> 8h55/week planned (target 8h55, within availability: yes)
Weeks: 10 (requested 10) · max increase 10%/week · final load band: moderate

Week by week (total · % of availability · phase):
  week  1    3h55   36%  foundation   · milestone_start
  week  2    4h05   37%  foundation   review
  week  3    4h35   42%  foundation
  week  4    5h15   48%  foundation   review
  week  5    6h05   55%  build        · milestone_halfway
  week  6    6h45   61%  build        review
  week  7    7h35   69%  build
  week  8    8h15   75%  consolidate  review
  week  9    8h45   80%  consolidate
  week 10    8h55   81%  review       review · milestone_final
```

![ARA 1169 page](assets/print.png)

![Weekly load chart](assets/grafico.svg)

## How to run

Requires Node.js 22.18+ (native TypeScript type stripping). No
install step, no dependencies.

```bash
./bin/ara1169 demo                      # offline demo (fictional)
./bin/ara1169 demo --json               # same demo as JSON
./bin/ara1169 plan exemplo/plano.json   # build a plan from JSON
./bin/ara1169 plan file.json --json     # full plan as JSON
./bin/ara1169 grafico                   # print the SVG chart
./bin/ara1169 serve                     # page at http://127.0.0.1:11690/
./bin/ara1169 --version
make test                               # node --test tests/*.test.ts
make check                              # tests + chart diff + demo + example
```

Input JSON: `{ availabilityMinutesPerWeek, daysPerWeek?, weeks?,
maxWeeklyIncreasePct?, caregiverName?, careRecipient?, goals:
[{ id, name, category?, currentMinutesPerWeek,
targetMinutesPerWeek, sessionsPerWeek?, priority? (1..3) }] }`.
See `exemplo/plano.json`.

## Local API (127.0.0.1:11690 only)

| Route | Description |
|---|---|
| `GET /` | Trilingual page (EN default, PT, ES; preference saved) |
| `GET /api/health` | `{"ok":true,"agente":"ara1169","porta":11690}` |
| `GET /api/demo` | The fictional demo plan as JSON |
| `POST /api/plan` | Build a plan from the JSON described above |

## Trilingual

English is the main language; the web interface is complete in
English, Portuguese and Spanish with a visible EN/PT/ES selector,
the preference saved in `localStorage`, and the document `lang`
changing with it. READMEs: [English](README.md) ·
[Português](README.pt-BR.md) · [Español](README.es.md).

## Privacy and honest limits

- Local/private by design: the server binds only to `127.0.0.1:11690`,
  there is no CDN, account or telemetry, and your numbers never
  leave the machine.
- It reasons only over the minutes and availability you declare; it
  knows nothing about diagnoses, medication or the person you care
  for, and it does not replace a health professional, a care team
  or emergency services.
- A plan is a starting point for conversation with family and
  professionals — adjust it at every review checkpoint.

## Tests

```bash
node --test tests/*.test.ts   # core ramp/caps, API, trilingual UI + READMEs
```

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
