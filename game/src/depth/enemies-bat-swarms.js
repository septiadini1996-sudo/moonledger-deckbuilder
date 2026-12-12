// Bat swarms, 6 ranks.
import { buildSpecies } from "./enemy-factory.js";

export const BAT_ENEMIES = buildSpecies(
  "BAT", "SWARM", "bat", "#4a3a6e", 16, 4,
  ["strike", "strike", "strike", "wait"],
);
