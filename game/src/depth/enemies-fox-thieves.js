// Foxes steal gold on their phase unless wane or delay stops them.
import { buildSpecies } from "./enemy-factory.js";

export const FOX_ENEMIES = buildSpecies(
  "FOX", "THIEF", "fox", "#c96a2e", 22, 6,
  ["steal", "strike", "wait", "steal"],
);
