// Shop stock: three cards, a charm and a tonic, priced.
import { ALL_CHARMS } from "../depth/catalogue-of-96-charms.js";
import { ALL_TONICS } from "../depth/catalogue-of-24-tonics.js";
import { rollRewardCards } from "./reward-choices.js";
import { shopPrice } from "./charm-hooks.js";

export function stockShop(run) {
  const fresh = ALL_CHARMS.filter((c) => !run.charms.includes(c.id));
  return {
    cards: rollRewardCards(run).map((id) => ({ id, price: shopPrice(run, 70) })),
    charm: fresh.length ? { id: run.rng.pick(fresh).id, price: shopPrice(run, 175) } : null,
    tonic: { id: run.rng.pick(ALL_TONICS).id, price: shopPrice(run, 40) },
    removePrice: shopPrice(run, 60),
  };
}
