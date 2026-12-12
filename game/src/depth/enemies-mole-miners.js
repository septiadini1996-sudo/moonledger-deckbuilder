// Moles dig under ward and surface with your gold.
import { buildSpecies } from "./enemy-factory.js";

export const MOLE_ENEMIES = buildSpecies(
  "MOLE", "MINER", "mole", "#5a4632", 24, 6,
  ["steal", "ward", "strike", "steal"],
);
