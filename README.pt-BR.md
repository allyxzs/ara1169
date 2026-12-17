# ARA 1169 · Plano de Cuidadores

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1169](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1169" width="96">

> Uma escadinha suave para a rotina de cuidado: pequenos degraus
> semanais de onde você está até onde quer chegar — nunca um salto
> para a sobrecarga.

O ARA 1169 (Caregiver Plans) é um agente **local e privado** da
família ARA (11xx Pessoas, Cuidado & Bem-Estar). Ele monta planos
graduais, semana a semana, para cuidadores a partir de metas de
cuidado, da sua disponibilidade real e de um teto seguro de
progressão. Tudo roda na sua máquina: sem conta, sem telemetria, sem
rede externa, zero dependências (TypeScript no Node 22+, type
stripping nativo).

> ⚠️ **Ressalva honesta de saúde:** isto é um apoio de organização
> sobre números que você fornece. Ele **não substitui um profissional de saúde**, uma equipe de cuidado nem serviços de emergência, e
> não faz nenhuma recomendação médica. A cuidadora da demo é fictícia.

## O que ele faz

- **Metas com rampa**: cada meta vai dos minutos semanais atuais até
  o alvo (caminhadas, refeições, checagem de medicação, visitas
  sociais, papelada…), com as sessões por semana interpoladas no
  caminho.
- **Teto seguro de progressão**: a carga total cresce no máximo
  `maxWeeklyIncreasePct` por semana (padrão +10%, ou +30 min, o que
  for maior). Se as semanas pedidas forem curtas demais para esse
  ritmo, o plano é **estendido com honestidade** e avisa.
- **Disponibilidade é teto rígido**: se as metas passam da sua
  disponibilidade real, elas são reduzidas (metas de prioridade 1
  mantêm uma fatia maior) em vez de planejar sobrecarga.
- **Fases e revisões**: fundação → construção → consolidação →
  revisão, marcos no início/meio/fim e pontos de revisão a cada duas
  semanas com três perguntas de reflexão.
- **Leitura da carga do cuidador**: uso final da sua disponibilidade
  (leve / moderada / pesada / sobrecarga), checagem de dia de
  descanso e recomendações de respiro e divisão de tarefas quando a
  carga está alta.

## Demo (determinística, offline, fictícia)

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

![Página do ARA 1169](assets/print.png)

![Gráfico da carga semanal](assets/grafico.svg)

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```bash
./bin/ara1169 demo                      # demo offline (fictícia)
./bin/ara1169 demo --json               # a mesma demo em JSON
./bin/ara1169 plan exemplo/plano.json   # monta um plano de um JSON
./bin/ara1169 plan arquivo.json --json  # plano completo em JSON
./bin/ara1169 grafico                   # imprime o gráfico SVG
./bin/ara1169 serve                     # página em http://127.0.0.1:11690/
./bin/ara1169 --version
make test                               # node --test tests/*.test.ts
make check                              # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: `{ availabilityMinutesPerWeek, daysPerWeek?, weeks?,
maxWeeklyIncreasePct?, caregiverName?, careRecipient?, goals:
[{ id, name, category?, currentMinutesPerWeek,
targetMinutesPerWeek, sessionsPerWeek?, priority? (1..3) }] }`.
Veja `exemplo/plano.json`.

## API local (só 127.0.0.1:11690)

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue (EN padrão, PT, ES; preferência salva) |
| `GET /api/health` | `{"ok":true,"agente":"ara1169","porta":11690}` |
| `GET /api/demo` | O plano fictício da demo em JSON |
| `POST /api/plan` | Monta um plano a partir do JSON acima |

## Trilíngue

O inglês é o idioma principal; a interface web é completa em inglês,
português e espanhol, com seletor EN/PT/ES visível, preferência
salva em `localStorage` e o `lang` do documento mudando junto.
READMEs: [English](README.md) · [Português](README.pt-BR.md) ·
[Español](README.es.md).

## Privacidade e limites honestos

- Local/privado por desenho: o servidor escuta só em
  `127.0.0.1:11690`, sem CDN, conta ou telemetria, e seus números
  nunca saem da máquina.
- Ele raciocina só sobre os minutos e a disponibilidade que você
  declara; não sabe nada sobre diagnósticos, medicação ou a pessoa
  cuidada, e não substitui um profissional de saúde, uma equipe de
  cuidado nem serviços de emergência.
- Um plano é ponto de partida para conversar com a família e com
  profissionais — ajuste a cada ponto de revisão.

## Testes

```bash
node --test tests/*.test.ts   # rampa/tetos, API, UI trilíngue + READMEs
```

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
