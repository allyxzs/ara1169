// main.ts — CLI of ARA 1169 Caregiver Plans (Plano de Cuidadores).
//
//   bin/ara1169 demo [--json]
//   bin/ara1169 plan exemplo/plano.json [--json]
//   bin/ara1169 grafico [file.svg]
//   bin/ara1169 serve [--porta 11690]
//   bin/ara1169 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { gerarPlano, ErroPlano } from "./plano.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1169 · Caregiver Plans ${VERSAO}
Gradual week-by-week plans for caregivers — local and private.

From care goals (current weekly minutes -> target), your real
availability and a safe progression cap, it builds a gentle ramp:
weekly totals, sessions per goal, phases, review checkpoints every
two weeks, load band and respite warnings. If targets exceed your
availability they are scaled down, never planned as overload; if the
requested weeks are too short for the cap, the plan is extended and
says so. It is an organisational aid and does not replace a health
professional, a care team or emergency services.

Usage:
  ./bin/ara1169 demo                       offline demo (fictional caregiver)
  ./bin/ara1169 demo --json                the same demo as JSON
  ./bin/ara1169 plan exemplo/plano.json     build a plan from a JSON file
  ./bin/ara1169 plan file.json --json      full plan as JSON
  ./bin/ara1169 grafico                    print assets/grafico.svg
  ./bin/ara1169 grafico out.svg            write the chart to out.svg
  ./bin/ara1169 serve                      page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1169 --version                  version
  ./bin/ara1169 help                       this help

Input JSON: { availabilityMinutesPerWeek, daysPerWeek?, weeks?,
maxWeeklyIncreasePct?, caregiverName?, careRecipient?,
goals: [{ id, name, category?, currentMinutesPerWeek,
targetMinutesPerWeek, sessionsPerWeek?, priority? 1..3 }] }.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1169 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "plano") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroPlano("usage: ara1169 plan <plan.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroPlano(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = gerarPlano(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroPlano("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
