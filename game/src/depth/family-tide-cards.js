// TIDE family: heal, ward and hit in one motion. 30 cards.
import { buildFamily } from "./card-factory.js";

export const TIDE_CARDS = buildFamily("TIDE", "#14586e", "🌊", "TIDE", [
  ["MOONPOOL", 1, 4, "healWard"],
  ["SALT AND SILVER", 1, 4, "hitWard"],
  ["LOW TIDE", 1, 5, "hit"],
  ["HIGH TIDE", 2, 8, "hitWard"],
  ["ROCKPOOL REST", 1, 5, "healWard"],
  ["THE PULL", 1, 6, "hit"],
  ["UNDERTOW", 2, 9, "hit"],
  ["MOONLIT SHORE", 2, 7, "healWard"],
  ["WAVE ANSWERS", 2, 7, "hitWard"],
  ["SPRING TIDE", 2, 11, "hit"],
  ["DEEP BREATH", 1, 6, "healWard"],
  ["THE NINTH WAVE", 3, 14, "hit"],
  ["TIDE OF LEDGERS", 2, 5, "goldDraw"],
  ["FULL MOON FLOOD", 3, 10, "hitAll"],
  ["THE SEA KEEPS BOOKS", 3, 9, "healWard"],
]);
