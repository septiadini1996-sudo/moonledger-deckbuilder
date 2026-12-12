// Phase advance: wane ticks, then scheduled intents fire.
import { damageEnemy, livingEnemies, checkCombatOver } from "./damage-and-death.js";
import { resolveIntent } from "./resolve-intent.js";

export function advancePhase(run) {
  const combat = run.combat;
  if (combat.phase >= 6) return;
  combat.phase += 1;
  run.stats.phasesTurned += 1;
  for (const enemy of livingEnemies(run)) {
    if (enemy.wane > 0) damageEnemy(run, enemy, enemy.wane, "wane");
  }
  if (checkCombatOver(run)) return;
  for (const enemy of livingEnemies(run)) {
    if (!enemy.intent.resolved && enemy.intent.phase === combat.phase) {
      resolveIntent(run, enemy);
      if (checkCombatOver(run)) return;
    }
  }
}

export function finishTurnPhases(run) {
  while (run.combat.phase < 6 && !run.combat.over) advancePhase(run);
  for (const enemy of livingEnemies(run)) {
    if (!enemy.intent.resolved && enemy.intent.phase > 6) {
      enemy.intent.resolved = true;
      run.stats.pushedPast += 1;
    }
  }
}
