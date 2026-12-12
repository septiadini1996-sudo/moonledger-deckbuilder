// Stage run won.
import { botRun } from "../engine/bot-plays-the-run.js";

export function stageRunWon(seed = "LEDGER20") {
  const run = botRun(seed);
  run.screen = run.won ? "won" : "lost";
  return run;
}
