// MOON family: push their strike past phase 6 and it never lands. 30 cards.
import { buildFamily } from "./card-factory.js";

export const MOON_CARDS = buildFamily("MOON", "#3d3a6e", "🌙", "DELAY", [
  ["MOON TAP", 1, 6, "delayHit"],
  ["LATE ARRIVAL", 1, 4, "delayHit"],
  ["CLOUD OVER", 1, 4, "delayAll"],
  ["PHASE SHOVE", 2, 8, "delayHit"],
  ["THE LONG WAY ROUND", 1, 5, "delayAll"],
  ["STAY YOUR HAND", 0, 2, "delayHit"],
  ["ECLIPSE VEIL", 2, 7, "delayAll"],
  ["MOONSHADOW", 1, 5, "delayHit"],
  ["TIDE TABLE ERROR", 1, 6, "delayAll"],
  ["ONE PHASE LATE", 2, 10, "delayHit"],
  ["HIDE THE MOON", 2, 9, "delayAll"],
  ["ORBITAL DRIFT", 1, 7, "delayHit"],
  ["THE MISSING PHASE", 3, 12, "delayHit"],
  ["NEW MOON", 3, 11, "delayAll"],
  ["STOP THE SKY", 3, 14, "delayHit"],
]);
