import { drawCards } from "./draw-cards.js";
import { rollIntent } from "./enemy-intents.js";
import { charmValue } from "./charm-hooks.js";
import { triggerEclipse, finishTurnPhases } from "./phase-advance.js";
import { livingEnemies, checkCombatOver } from "./damage-and-death.js";
export function endTurn(run) {
  const fight = run.combat;
  if (fight.over) return;
  finishTurnPhases(run);
  if (checkCombatOver(run)) return;
  triggerEclipse(run);
  if (checkCombatOver(run)) return;
  fight.discard.push(...fight.hand.splice(0));
  for (const foe of livingEnemies(run)) foe.wane = Math.max(0, foe.wane - 1);
  fight.phase = 1; fight.turn += 1;
  fight.ward = Math.min(fight.ward, charmValue(run, "wardKeep"));
  fight.riposte = 0; fight.firstHitUsed = false;
  const opening = fight.turn === 2 ? charmValue(run, "startEnergy") : 0;
  fight.energy = fight.maxEnergy + fight.energyNext + opening;
  fight.energyNext = 0;
  livingEnemies(run).forEach((foe) => rollIntent(run, foe));
  drawCards(run, 5 + charmValue(run, "drawPlus"));
}
