// House of Gold charms: twelve ways the ledger pays you.
import { buildCharms } from "./charm-factory.js";

export const GOLD_CHARMS = buildCharms("GOLD", [
  ["Copper Moon", "🪙", "goldBonus", 6],
  ["Pedlar's Smile", "🙂", "discount", 10],
  ["Golden Bookmark", "🔖", "goldBonus", 8],
  ["Moon Tax Receipt", "🧾", "discount", 15],
  ["Interest Seed", "🌱", "goldBonus", 10],
  ["Gilded Page", "📜", "drawPlus", 1],
  ["Keeper's Purse", "👛", "goldBonus", 12],
  ["Double Entry Charm", "📖", "goldBonus", 14],
  ["Golden Rule Charm", "📏", "discount", 20],
  ["Dividend Bell", "🔔", "goldBonus", 16],
  ["The Golden Ledger Charm", "🏆", "goldBonus", 20],
  ["Every Debt Paid Charm", "💰", "discount", 25],
]);
