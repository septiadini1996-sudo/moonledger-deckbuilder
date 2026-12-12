// House of Ember charms: twelve ways to hit harder.
import { buildCharms } from "./charm-factory.js";

export const EMBER_CHARMS = buildCharms("EMBER", [
  ["Coal Heart", "🪨", "hitPlus", 3],
  ["Lantern Charm", "🏮", "hitPlus", 3],
  ["Spark Jar", "🫙", "startEnergy", 1],
  ["Hot Iron Charm", "🔥", "hitPlus", 4],
  ["Bonfire Stone", "🪵", "maxHp", 8],
  ["Ember Storm Charm", "🌪", "hitPlus", 5],
  ["Furnace Key", "🗝", "hitPlus", 6],
  ["Moonfire Charm", "🌙", "hitPlus", 6],
  ["Cinder Crown", "👑", "hitPlus", 7],
  ["Last Lantern Charm", "🏮", "healAfter", 6],
  ["Starfall Shard", "⭐", "hitPlus", 8],
  ["The Sun Remembered Charm", "☀", "hitPlus", 10],
]);
