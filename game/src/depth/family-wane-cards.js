// WANE family: damage that arrives phase by phase. 30 cards.
import { buildFamily } from "./card-factory.js";

export const WANE_CARDS = buildFamily("WANE", "#6e3a1d", "🌒", "WANE", [
  ["MOONDUST", 1, 2, "wane"],
  ["PALE ROT", 1, 3, "wane"],
  ["ASHEN KISS", 0, 1, "waneAll"],
  ["SLOW ECLIPSE", 2, 4, "wane"],
  ["GREY BLOOM", 1, 2, "waneAll"],
  ["CINDER MOTH", 1, 3, "wane"],
  ["THE THINNING", 2, 3, "waneAll"],
  ["RUST OF STARS", 1, 4, "wane"],
  ["HOLLOW LIGHT", 2, 5, "wane"],
  ["DUST TO DUST", 1, 2, "waneAll"],
  ["CRESCENT ROT", 2, 6, "wane"],
  ["PALE HARVEST", 3, 5, "waneAll"],
  ["MOONBLIGHT", 2, 7, "wane"],
  ["THE LONG DUSK", 3, 8, "wane"],
  ["TOTALITY", 3, 6, "waneAll"],
]);
