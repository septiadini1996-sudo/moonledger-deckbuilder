// Resolve intent: a scheduled strike, theft, ward or call lands.
import { damageHero, livingEnemies } from "./damage-and-death.js";

export function resolveIntent(run, enemy) {
  const { kind, amount } = enemy.intent;
  enemy.intent.resolved = true;
  if (kind === "strike") damageHero(run, amount, enemy);
  else if (kind === "steal") {
    const taken = Math.min(run.gold, amount);
    run.gold -= taken;
    enemy.stolen = (enemy.stolen || 0) + taken;
  } else if (kind === "ward") enemy.ward += amount;
  else if (kind === "buff") {
    for (const ally of livingEnemies(run)) ally.buff += amount;
  }
}
