// House of Wane charms: twelve ways for time to bite.
import { buildCharms } from "./charm-factory.js";

export const WANE_CHARMS = buildCharms("WANE", [
  ["Grey Moth", "🦋", "wanePlus", 1],
  ["Pale Candle", "🕯", "wanePlus", 1],
  ["Ashen Hourglass", "⌛", "delayFirst", 1],
  ["Rotten Apple", "🍎", "wanePlus", 2],
  ["Moonblight Seed", "🌑", "wanePlus", 2],
  ["Dust Bell", "🔕", "delayFirst", 1],
  ["Crescent Knife", "🌙", "hitPlus", 3],
  ["The Thinning Veil", "🕸", "wanePlus", 3],
  ["Hollow Moon", "🌚", "wanePlus", 3],
  ["Final Dusk Charm", "🌆", "wanePlus", 4],
  ["Totality Stone", "⚫", "delayFirst", 2],
  ["Wane Crown", "👑", "wanePlus", 5],
]);
