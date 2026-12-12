import { charmValue } from "./charm-hooks.js";
import { finishTurnPhases, triggerEclipse } from "./phase-advance.js";
import { checkCombatOver, livingEnemies } from "./damage-and-death.js";
import { rollIntent } from "./enemy-intents.js";
import { drawCards } from "./draw-cards.js";

export function endTurn(run) {
  const combat = run.combat;
  if (combat.over) return;
  finishTurnPhases(run);
  if (checkCombatOver(run)) return;
  triggerEclipse(run);
  if (checkCombatOver(run)) return;
  combat.discard.push(...combat.hand);
  combat.hand = [];
  for (const enemy of livingEnemies(run)) {
    enemy.wane = Math.max(0, enemy.wane - 1);
  }
  combat.phase = 1;
  combat.turn += 1;
  combat.ward = Math.min(combat.ward, charmValue(run, "wardKeep"));
  combat.riposte = 0;
  combat.firstHitUsed = false;
  combat.energy = combat.maxEnergy + combat.energyNext +
    (combat.turn === 2 ? charmValue(run, "startEnergy") : 0);
  combat.energyNext = 0;
  for (const enemy of livingEnemies(run)) rollIntent(run, enemy);
  drawCards(run, 5 + charmValue(run, "drawPlus"));
}
