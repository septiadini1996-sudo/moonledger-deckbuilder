// Make an enemy: scale by eclipse and elite, schedule its intent.
import { eclipseScaling } from "../depth/eclipses-twenty-deep.js";
import { rollIntent } from "./enemy-intents.js";

export function makeEnemy(run, def, elite = false) {
  const scale = eclipseScaling(run.eclipse);
  const hp = Math.round(def.hp * scale.enemyHp * (elite ? 1.6 : 1));
  const enemy = {
    ...def, rank: def.rank ?? 4, hp, maxHp: hp, ward: 0, wane: 0, buff: 0,
    patternIdx: run.rng.int(def.pattern.length),
    dmg: def.dmg + scale.enemyDmg + (elite ? 2 : 0),
    elite, dead: false, intent: null,
  };
  rollIntent(run, enemy);
  return enemy;
}
