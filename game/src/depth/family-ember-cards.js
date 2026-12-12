// EMBER family: the big hits, some of which burn away. 30 cards.
import { buildFamily } from "./card-factory.js";

export const EMBER_CARDS = buildFamily("EMBER", "#6e2a14", "🔥", "HIT", [
  ["SPARK", 0, 3, "quickHit"],
  ["LANTERN SWING", 1, 7, "hit"],
  ["COAL THROW", 1, 6, "hit"],
  ["BONFIRE", 2, 8, "hitAll"],
  ["EMBER STORM", 2, 7, "hitAll"],
  ["HOT IRON", 1, 8, "hit"],
  ["ASH FALLS", 1, 4, "hitAll"],
  ["THE FURNACE DOOR", 2, 12, "hit"],
  ["WILDFIRE LEDGER", 2, 9, "hitAll"],
  ["MOONFIRE", 2, 13, "hit"],
  ["CINDER RAIN", 3, 11, "hitAll"],
  ["THE LAST LANTERN", 3, 16, "hit"],
  ["STARFALL", 3, 18, "hit"],
  ["INFERNO OF PHASES", 3, 13, "hitAll"],
  ["THE SUN REMEMBERED", 3, 22, "hit"],
]);
