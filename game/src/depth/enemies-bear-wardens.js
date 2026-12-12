// Bears ward themselves, then hit like a falling door.
import { buildSpecies } from "./enemy-factory.js";

export const BEAR_ENEMIES = buildSpecies(
  "BEAR", "WARDEN", "bear", "#6e4a2e", 46, 9,
  ["ward", "strike", "strike", "wait"],
);
