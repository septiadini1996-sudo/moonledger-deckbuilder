// House of Tide charms: twelve ways to come back up.
import { buildCharms } from "./charm-factory.js";

export const TIDE_CHARMS = buildCharms("TIDE", [
  ["Rockpool Shell", "🐚", "healAfter", 4],
  ["Moonpool Mirror", "🪞", "maxHp", 8],
  ["Salt Heart", "🧂", "healAfter", 5],
  ["Tide Table", "🌊", "delayFirst", 1],
  ["Deep Breath Charm", "🫧", "healAfter", 6],
  ["Wave Crest", "🏄", "hitPlus", 4],
  ["Undertow Hook", "🪝", "hitPlus", 5],
  ["Moonlit Shore Charm", "🏖", "maxHp", 10],
  ["Spring Tide Charm", "🌕", "healAfter", 8],
  ["The Ninth Wave Charm", "🌊", "hitPlus", 7],
  ["Sea Ledger", "📘", "drawPlus", 1],
  ["Full Moon Flood Charm", "🌊", "healAfter", 10],
]);
