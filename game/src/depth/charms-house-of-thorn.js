// House of Thorn charms: twelve ways the hedge answers.
import { buildCharms } from "./charm-factory.js";

export const THORN_CHARMS = buildCharms("THORN", [
  ["Briar Glove Charm", "🧤", "startWard", 5],
  ["Nettle Charm", "🌿", "hitPlus", 3],
  ["Rose Ledger Charm", "🌹", "goldBonus", 8],
  ["Thorn Coat Charm", "🧥", "wardKeep", 4],
  ["Old Grudge Charm", "📓", "hitPlus", 4],
  ["Bramble Charm", "🌿", "startWard", 7],
  ["Ironwood Charm", "🪵", "maxHp", 10],
  ["Hedge Answers Charm", "🦔", "wardKeep", 6],
  ["Wild Rose Charm", "🌹", "healAfter", 5],
  ["Ancient Briar Charm", "🌳", "maxHp", 14],
  ["Forest Remembers Charm", "🌲", "wardKeep", 8],
  ["Crown of Thorns Charm", "👑", "hitPlus", 8],
]);
