// Bot shops and rewards: take what the plan needs, skip the rest.
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { gainCharm } from "./gain-a-charm.js";

export function takeReward(run) {
  const reward = run.reward;
  if (!reward) return;
  if (reward.charm) gainCharm(run, reward.charm);
  if (reward.tonic) run.tonics.push(reward.tonic);
  let best = null;
  let bestScore = run.deck.length < 30 ? 6 : 11;
  for (const id of reward.cards) {
    const card = cardById(id);
    const e = card.effects;
    const score = (e.hit || 0) + (e.hitAll || 0) * 2 + (e.wane || 0) * 3 +
      (e.ward || 0) + (e.delay || 0) * 5 - card.cost * 2;
    if (score > bestScore) { bestScore = score; best = id; }
  }
  if (best) run.deck.push(best);
}

export function botShop(run) {
  const shop = run.shop;
  if (shop.charm && run.gold >= shop.charm.price + 40) {
    run.gold -= shop.charm.price;
    gainCharm(run, shop.charm.id);
    shop.charm = null;
  }
  for (const item of shop.cards) {
    if (run.gold >= item.price + 30) {
      run.gold -= item.price;
      run.deck.push(item.id);
      break;
    }
  }
}
