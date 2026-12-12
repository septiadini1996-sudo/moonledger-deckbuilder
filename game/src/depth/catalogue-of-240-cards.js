// The catalogue: 8 families x 30 cards = 240 cards, counted by selftest.
import { WARDEN_CARDS } from "./family-warden-cards.js";
import { WANE_CARDS } from "./family-wane-cards.js";
import { TEMPO_CARDS } from "./family-tempo-cards.js";
import { MOON_CARDS } from "./family-moon-cards.js";
import { THORN_CARDS } from "./family-thorn-cards.js";
import { TIDE_CARDS } from "./family-tide-cards.js";
import { EMBER_CARDS } from "./family-ember-cards.js";
import { LEDGER_CARDS } from "./family-ledger-cards.js";

export const CARD_FAMILIES = [
  WARDEN_CARDS, WANE_CARDS, TEMPO_CARDS, MOON_CARDS,
  THORN_CARDS, TIDE_CARDS, EMBER_CARDS, LEDGER_CARDS,
];

export const ALL_CARDS = CARD_FAMILIES.flat();
export const CARD_BY_ID = new Map(ALL_CARDS.map((c) => [c.id, c]));

export function cardById(id) {
  const card = CARD_BY_ID.get(id);
  if (!card) throw new Error(`unknown card ${id}`);
  return card;
}

export function rewardPool(floor) {
  // Later floors offer the stronger half of the catalogue more often.
  return ALL_CARDS.filter((c) => !c.upgraded || floor > 1);
}
