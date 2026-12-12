// House of Ward charms: twelve ways to not be hit.
import { buildCharms } from "./charm-factory.js";

export const WARD_CHARMS = buildCharms("WARD", [
  ["Oaken Doorstop", "🚪", "startWard", 4],
  ["Silver Buckle", "🪙", "wardKeep", 3],
  ["Keeper's Mitten", "🧤", "maxHp", 6],
  ["Stone Pillow", "🪨", "healAfter", 3],
  ["Iron Umbrella Charm", "☂", "startWard", 6],
  ["Threshold Rune", "ᚦ", "wardKeep", 5],
  ["Padded Ledger", "📕", "maxHp", 9],
  ["Moonlit Shield", "🛡", "startWard", 8],
  ["Second Skin", "🧥", "maxHp", 12],
  ["Warden's Bell", "🔔", "delayFirst", 1],
  ["The Long Wall Charm", "🧱", "wardKeep", 8],
  ["Aegis Seed", "🌰", "healAfter", 5],
]);
