// Toads sing wane onto you and heal their friends.
import { buildSpecies } from "./enemy-factory.js";

export const TOAD_ENEMIES = buildSpecies(
  "TOAD", "SINGER", "toad", "#4d7a3a", 26, 5,
  ["buff", "strike", "ward", "strike"],
);
