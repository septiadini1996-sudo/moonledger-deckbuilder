// House of Moon charms: twelve ways to bend the schedule.
import { buildCharms } from "./charm-factory.js";

export const MOON_CHARMS = buildCharms("MOON", [
  ["Crescent Charm", "🌙", "delayFirst", 1],
  ["Cloud Charm", "☁", "startWard", 5],
  ["Phase Shove Charm", "🌓", "delayFirst", 1],
  ["Eclipse Veil Charm", "🌑", "wardKeep", 5],
  ["Moonshadow Charm", "🌒", "hitPlus", 4],
  ["Tide Error Charm", "📅", "delayFirst", 1],
  ["Hide the Moon Charm", "🌚", "startWard", 8],
  ["Orbital Charm", "🪐", "drawPlus", 1],
  ["Missing Phase Charm", "🌘", "delayFirst", 2],
  ["New Moon Charm", "🌑", "healAfter", 6],
  ["Stop the Sky Charm", "⏸", "delayFirst", 2],
  ["Moon Crown", "👑", "startEnergy", 2],
]);
