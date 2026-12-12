// Crow counters, 6 ranks.
import { buildSpecies } from "./enemy-factory.js";

export const CROW_ENEMIES = buildSpecies(
  "CROW", "COUNTER", "crow", "#2e3440", 21, 6,
  ["buff", "strike", "steal", "strike"],
);
