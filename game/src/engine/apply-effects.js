// Apply effects: what a card or tonic actually does.
import { charmValue } from "./charm-hooks.js";
import { damageEnemy, livingEnemies } from "./damage-and-death.js";
import { drawCards } from "./draw-cards.js";
import { heal, gainGold } from "./run-state.js";

export function applyEffects(run, effects, target) {
  const combat = run.combat;
  const hitBonus = combat.strength +
    (combat.firstHitUsed ? 0 : charmValue(run, "hitPlus"));
  if (effects.hit && target) {
    damageEnemy(run, target, effects.hit + hitBonus, "hit");
    combat.firstHitUsed = true;
  }
  if (effects.hitAll) {
    for (const e of livingEnemies(run)) {
      damageEnemy(run, e, effects.hitAll + hitBonus, "hit");
    }
    combat.firstHitUsed = true;
  }
  if (effects.ward) combat.ward += effects.ward;
  if (effects.riposte) combat.riposte += effects.riposte;
  if (effects.wane && target) target.wane += effects.wane + charmValue(run, "wanePlus");
  if (effects.waneAll) {
    for (const e of livingEnemies(run)) e.wane += effects.waneAll + charmValue(run, "wanePlus");
  }
  if (effects.delay && target) target.intent.phase += effects.delay;
  if (effects.delayAll) {
    for (const e of livingEnemies(run)) e.intent.phase += effects.delayAll;
  }
  if (effects.draw) drawCards(run, effects.draw);
  if (effects.energy) combat.energy += effects.energy;
  if (effects.energyNext) combat.energyNext += effects.energyNext;
  if (effects.heal) heal(run, effects.heal);
  if (effects.gold) gainGold(run, effects.gold);
  if (effects.strength) combat.strength += effects.strength;
}
