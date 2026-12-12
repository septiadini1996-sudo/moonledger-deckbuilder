// WARDEN family: ward first, answer second. 15 bases x 2 forms = 30 cards.
import { buildFamily } from "./card-factory.js";

export const WARDEN_CARDS = buildFamily("WARDEN", "#1d5a6e", "🛡", "WARD", [
  ["DOORWARD", 1, 5, "ward"],
  ["BEFORE THE BITE", 1, 4, "wardRiposte"],
  ["OAKEN LATCH", 1, 6, "ward"],
  ["STANDING STONE", 2, 11, "ward"],
  ["MOONSCREEN", 1, 4, "wardNext"],
  ["KEEPER'S COAT", 1, 5, "ward"],
  ["THRESHOLD", 0, 3, "ward"],
  ["IRON UMBRELLA", 2, 9, "wardRiposte"],
  ["NIGHT WATCH", 1, 5, "wardNext"],
  ["BARRICADE OF BOOKS", 2, 12, "ward"],
  ["SILVER BUCKLER", 1, 6, "wardRiposte"],
  ["HOLD THE STAIR", 2, 10, "ward"],
  ["WARDEN'S OATH", 2, 8, "healWard"],
  ["THE LONG WALL", 3, 18, "ward"],
  ["AEGIS OF PHASES", 3, 14, "wardRiposte"],
]);
