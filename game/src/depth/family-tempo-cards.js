// TEMPO family: energy and cards, bought with the moon's turn. 30 cards.
import { buildFamily } from "./card-factory.js";

export const TEMPO_CARDS = buildFamily("TEMPO", "#14586e", "⚡", "TEMPO", [
  ["QUICKSTEP", 0, 3, "quickHit"],
  ["SECOND WIND", 1, 2, "drawEnergy"],
  ["MOONWATER", 0, 1, "energyBurn"],
  ["TURN THE PAGE", 1, 2, "drawEnergy"],
  ["SILVER DASH", 1, 5, "quickHit"],
  ["BORROWED HOUR", 0, 2, "energyBurn"],
  ["LEDGER GLANCE", 1, 3, "drawEnergy"],
  ["NIGHT MARKET", 1, 4, "goldDraw"],
  ["PHASE SKIP", 1, 6, "quickHit"],
  ["FULL SAILS", 2, 3, "drawEnergy"],
  ["STARLIGHT SIP", 1, 2, "energyBurn"],
  ["THE FAST LEDGER", 2, 4, "drawEnergy"],
  ["COMET RUN", 2, 9, "quickHit"],
  ["MIDNIGHT OIL", 1, 3, "energyBurn"],
  ["PERPETUAL MOTION", 3, 5, "drawEnergy"],
]);
