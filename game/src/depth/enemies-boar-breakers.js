// Boars break ward first and ask questions later.
import { buildSpecies } from "./enemy-factory.js";

export const BOAR_ENEMIES = buildSpecies(
  "BOAR", "BREAKER", "boar", "#6e3a3a", 40, 9,
  ["strike", "strike", "wait", "strike"],
);
