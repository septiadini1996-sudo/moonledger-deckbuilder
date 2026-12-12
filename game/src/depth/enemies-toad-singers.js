// Toad singers, 6 ranks.
import { buildSpecies } from "./enemy-factory.js";

export const TOAD_ENEMIES = buildSpecies(
  "TOAD", "SINGER", "toad", "#4d7a3a", 26, 5,
  ["buff", "strike", "ward", "strike"],
);
