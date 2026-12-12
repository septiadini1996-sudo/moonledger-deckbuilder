// Lynxes hunt the keeper with the fullest purse.
import { buildSpecies } from "./enemy-factory.js";

export const LYNX_ENEMIES = buildSpecies(
  "LYNX", "HUNTER", "lynx", "#9a7a4a", 28, 8,
  ["strike", "wait", "strike", "steal"],
);
