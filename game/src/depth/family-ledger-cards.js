// LEDGER family: gold, draw and compounding strength. 30 cards.
import { buildFamily } from "./card-factory.js";

export const LEDGER_CARDS = buildFamily("LEDGER", "#5a4a14", "📖", "GOLD", [
  ["SMALL PRINT", 0, 2, "goldDraw"],
  ["INTEREST", 1, 3, "goldDraw"],
  ["BALANCE THE BOOKS", 1, 2, "drawEnergy"],
  ["MOON TAX", 1, 4, "goldDraw"],
  ["COMPOUND", 2, 2, "strength"],
  ["AUDIT", 1, 5, "hit"],
  ["GOLDEN RULE", 2, 6, "goldDraw"],
  ["THE FINE PRINT BITES", 2, 9, "hit"],
  ["DIVIDEND", 1, 5, "goldDraw"],
  ["KEEPER'S CUT", 2, 7, "goldDraw"],
  ["DOUBLE ENTRY", 2, 3, "drawEnergy"],
  ["SETTLE ACCOUNTS", 2, 11, "hit"],
  ["THE GOLDEN LEDGER", 3, 9, "goldDraw"],
  ["FINAL AUDIT", 3, 15, "hit"],
  ["EVERY DEBT PAID", 3, 4, "strength"],
]);
