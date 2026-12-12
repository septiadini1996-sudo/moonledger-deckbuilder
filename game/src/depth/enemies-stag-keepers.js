// Stag keepers, 6 ranks.
import { buildSpecies } from "./enemy-factory.js";

export const STAG_ENEMIES = buildSpecies(
  "STAG", "CHARGER", "stag", "#7a5a3a", 38, 10,
  ["wait", "strike", "strike", "ward"],
);
