// Wolves bite hard and early; ward or delay answers them.
import { buildSpecies } from "./enemy-factory.js";

export const WOLF_ENEMIES = buildSpecies(
  "WOLF", "BITER", "wolf", "#5a6a7a", 33, 7,
  ["strike", "strike", "ward", "strike"],
);
