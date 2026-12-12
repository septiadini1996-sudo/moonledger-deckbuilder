// The enemy catalogue: 12 species x 6 ranks = 72 enemies.
import { FOX_ENEMIES } from "./enemies-fox-thieves.js";
import { WOLF_ENEMIES } from "./enemies-wolf-biters.js";
import { OWL_ENEMIES } from "./enemies-owl-callers.js";
import { BEAR_ENEMIES } from "./enemies-bear-wardens.js";
import { BAT_ENEMIES } from "./enemies-bat-swarms.js";
import { TOAD_ENEMIES } from "./enemies-toad-singers.js";
import { STAG_ENEMIES } from "./enemies-stag-keepers.js";
import { LYNX_ENEMIES } from "./enemies-lynx-hunters.js";
import { MOLE_ENEMIES } from "./enemies-mole-miners.js";
import { CROW_ENEMIES } from "./enemies-crow-counters.js";
import { BOAR_ENEMIES } from "./enemies-boar-breakers.js";
import { MOTH_ENEMIES } from "./enemies-moth-dreamers.js";

export const ENEMY_SPECIES = [
  FOX_ENEMIES, WOLF_ENEMIES, OWL_ENEMIES, BEAR_ENEMIES,
  BAT_ENEMIES, TOAD_ENEMIES, STAG_ENEMIES, LYNX_ENEMIES,
  MOLE_ENEMIES, CROW_ENEMIES, BOAR_ENEMIES, MOTH_ENEMIES,
];

export const ALL_ENEMIES = ENEMY_SPECIES.flat();
export const ENEMY_BY_ID = new Map(ALL_ENEMIES.map((e) => [e.id, e]));

export function enemiesForFloor(floor) {
  return ALL_ENEMIES.filter((e) => e.floor <= floor);
}
