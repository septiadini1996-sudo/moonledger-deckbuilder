// Moths dream wane into the room, phase by phase.
import { buildSpecies } from "./enemy-factory.js";

export const MOTH_ENEMIES = buildSpecies(
  "MOTH", "DREAMER", "moth", "#8a7aa8", 18, 5,
  ["buff", "wait", "strike", "buff"],
);
