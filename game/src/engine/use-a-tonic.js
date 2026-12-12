// Use a tonic: free, once, and it does not turn the moon.
import { TONIC_BY_ID } from "../depth/catalogue-of-24-tonics.js";
import { applyEffects } from "./apply-effects.js";
import { livingEnemies, checkCombatOver } from "./damage-and-death.js";

export function useTonic(run, tonicIndex) {
  const tonicId = run.tonics[tonicIndex];
  if (!tonicId || !run.combat || run.combat.over) return false;
  const tonic = TONIC_BY_ID.get(tonicId);
  run.tonics.splice(tonicIndex, 1);
  applyEffects(run, tonic.effect, livingEnemies(run)[0] || null);
  checkCombatOver(run);
  return true;
}
