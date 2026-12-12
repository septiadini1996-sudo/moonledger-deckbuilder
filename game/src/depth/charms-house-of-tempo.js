// House of Tempo charms: twelve ways to move first.
import { buildCharms } from "./charm-factory.js";

export const TEMPO_CHARMS = buildCharms("TEMPO", [
  ["Silver Skate", "⛸", "startEnergy", 1],
  ["Borrowed Minute", "⏱", "drawPlus", 1],
  ["Comet Tail", "☄", "hitPlus", 4],
  ["Moonwater Flask", "🧪", "tonicSlot", 1],
  ["Quick Ledger", "📒", "drawPlus", 1],
  ["Starlight Boots", "👢", "startEnergy", 1],
  ["Phase Feather", "🪶", "delayFirst", 1],
  ["Night Market Token", "🪙", "discount", 15],
  ["Second Moon", "🌕", "startEnergy", 2],
  ["Perpetual Top", "🌀", "drawPlus", 2],
  ["Tempo Crown", "👑", "startEnergy", 2],
  ["The Fastest Page", "📄", "drawPlus", 2],
]);
