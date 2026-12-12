// Wolf biters, 6 ranks.
import { buildSpecies } from "./enemy-factory.js";

export const WOLF_ENEMIES = buildSpecies(
  "WOLF", "BITER", "wolf", "#5a6a7a", 33, 7,
  ["strike", "strike", "ward", "strike"],
);
