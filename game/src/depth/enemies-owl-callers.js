// Owls call: their buff makes every other strike heavier.
import { buildSpecies } from "./enemy-factory.js";

export const OWL_ENEMIES = buildSpecies(
  "OWL", "CALLER", "owl", "#8a6a3a", 20, 5,
  ["buff", "strike", "wait", "buff"],
);
