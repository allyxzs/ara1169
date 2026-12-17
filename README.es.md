# ARA 1169 · Plan de Cuidadores

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1169](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1169" width="96">

> Una escalerita suave para la rutina de cuidado: pequeños peldaños
> semanales desde donde estás hasta donde quieres llegar, nunca un
> salto a la sobrecarga.

ARA 1169 (Plano de Cuidadores) es un agente **local y privado** de la
familia ARA (11xx Personas, Cuidado y Bienestar). Arma planes
graduales, semana a semana, para cuidadores a partir de metas de
cuidado, tu disponibilidad real y un tope seguro de progresión. Todo
corre en tu máquina: sin cuenta, sin telemetría, sin red externa,
cero dependencias (TypeScript en Node 22+, type stripping nativo).

> ⚠️ **Advertencia honesta de salud:** esto es un apoyo de
> organización sobre números que tú proporcionas. **No reemplaza a un profesional de salud**, un equipo de cuidado ni los servicios de
> emergencia, y no hace ninguna recomendación médica. La cuidadora
> de la demo es ficticia.

## Qué hace

- **Metas con rampa**: cada meta va de los minutos semanales
  actuales a la meta (caminatas, comidas, control de medicación,
  visitas sociales, papeleo…), con las sesiones por semana
  interpoladas en el camino.
- **Tope seguro de progresión**: la carga total crece como máximo
  `maxWeeklyIncreasePct` por semana (por defecto +10%, o +30 min, lo
  que sea mayor). Si las semanas pedidas son demasiado cortas para
  ese ritmo, el plan se **extiende con honestidad** y lo avisa.
- **La disponibilidad es un techo rígido**: si las metas superan tu
  disponibilidad real, se reducen (las de prioridad 1 conservan una
  parte mayor) en vez de planificar sobrecarga.
- **Fases y revisiones**: fundación → construcción → consolidación →
  revisión, hitos al inicio/mitad/final y puntos de revisión cada
  dos semanas con tres preguntas de reflexión.
- **Lectura de la carga del cuidador**: uso final de tu
  disponibilidad (ligera / moderada / pesada / sobrecarga), control
  del día de descanso y recomendaciones de respiro y de compartir
  tareas cuando la carga es alta.

## Demo (determinista, sin conexión, ficticia)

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

![Página de ARA 1169](assets/print.png)

![Gráfico de carga semanal](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```bash
./bin/ara1169 demo                      # demo sin conexión (ficticia)
./bin/ara1169 demo --json               # la misma demo en JSON
./bin/ara1169 plan exemplo/plano.json   # arma un plan desde un JSON
./bin/ara1169 plan archivo.json --json  # plan completo en JSON
./bin/ara1169 grafico                   # imprime el gráfico SVG
./bin/ara1169 serve                     # página en http://127.0.0.1:11690/
./bin/ara1169 --version
make test                               # node --test tests/*.test.ts
make check                              # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: `{ availabilityMinutesPerWeek, daysPerWeek?, weeks?,
maxWeeklyIncreasePct?, caregiverName?, careRecipient?, goals:
[{ id, name, category?, currentMinutesPerWeek,
targetMinutesPerWeek, sessionsPerWeek?, priority? (1..3) }] }`.
Ver `exemplo/plano.json`.

## API local (solo 127.0.0.1:11690)

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe (EN por defecto, PT, ES; preferencia guardada) |
| `GET /api/health` | `{"ok":true,"agente":"ara1169","porta":11690}` |
| `GET /api/demo` | El plan ficticio de la demo en JSON |
| `POST /api/plan` | Arma un plan desde el JSON descrito arriba |

## Trilingüe

El inglés es el idioma principal; la interfaz web es completa en
inglés, portugués y español, con selector EN/PT/ES visible,
preferencia guardada en `localStorage` y el `lang` del documento
cambiando con ella. READMEs: [English](README.md) ·
[Português](README.pt-BR.md) · [Español](README.es.md).

## Privacidad y límites honestos

- Local/privado por diseño: el servidor escucha solo en
  `127.0.0.1:11690`, sin CDN, cuenta ni telemetría, y tus números
  nunca salen de la máquina.
- Razona solo sobre los minutos y la disponibilidad que declaras; no
  sabe nada de diagnósticos, medicación o la persona cuidada, y no
  reemplaza a un profesional de salud, un equipo de cuidado ni los
  servicios de emergencia.
- Un plan es un punto de partida para conversar con la familia y con
  profesionales: ajústalo en cada punto de revisión.

## Pruebas

```bash
node --test tests/*.test.ts   # rampa/topes, API, UI trilingüe + READMEs
```

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
