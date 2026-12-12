// Reward choices: add 1 of 3 to your deck, each labelled by its plan.
import { rewardPool } from "../depth/catalogue-of-240-cards.js";

export function rollRewardCards(run) {
  const pool = rewardPool(run.floor);
  const picks = [];
  const seen = new Set();
  while (picks.length < 3) {
    const card = run.rng.pick(pool);
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    picks.push(card.id);
  }
  return picks;
}

export function planLabel(run, card) {
  const inDeck = run.deck.filter((id) => id.startsWith(card.family.toLowerCase())).length;
  if (inDeck === 0) return `STARTS A ${card.plan} PLAN`;
  return `ADDS TO ${card.plan} (${inDeck})`;
}
