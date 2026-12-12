// The boss catalogue: 3 floors x 3 bosses = 9 bosses.
import { FLOOR_ONE_BOSSES } from "./bosses-floor-one.js";
import { FLOOR_TWO_BOSSES } from "./bosses-floor-two.js";
import { FLOOR_THREE_BOSSES } from "./bosses-floor-three.js";

export const BOSSES_BY_FLOOR = [FLOOR_ONE_BOSSES, FLOOR_TWO_BOSSES, FLOOR_THREE_BOSSES];
export const ALL_BOSSES = BOSSES_BY_FLOOR.flat();

export function bossForFloor(floor, rng) {
  return rng.pick(BOSSES_BY_FLOOR[floor - 1]);
}
