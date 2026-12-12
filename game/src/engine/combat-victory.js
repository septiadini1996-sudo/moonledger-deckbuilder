// Combat victory: gold, a little moonlight healing, the reward.
import { ALL_CHARMS } from "../depth/catalogue-of-96-charms.js";
import { ALL_TONICS } from "../depth/catalogue-of-24-tonics.js";
import { charmValue, tonicSlots } from "./charm-hooks.js";
import { heal, gainGold } from "./run-state.js";
import { rollRewardCards } from "./reward-choices.js";

export function combatVictory(run) {
  const node = run.combat.node;
  run.stats.fightsWon += 1;
  if (node.type === "elite") run.stats.elitesBeaten += 1;
  const gold = (node.type === "boss" ? 90 : node.type === "elite" ? 42 : 19) +
    charmValue(run, "goldBonus") + run.rng.range(0, 10);
  gainGold(run, gold);
  heal(run, 2 + charmValue(run, "healAfter"));
  const reward = { gold, cards: rollRewardCards(run), charm: null, tonic: null };
  if (node.type === "boss" || (node.type === "elite" && run.rng.chance(0.35))) {
    const fresh = ALL_CHARMS.filter((c) => !run.charms.includes(c.id));
    if (fresh.length) reward.charm = run.rng.pick(fresh).id;
  }
  if (run.tonics.length < tonicSlots(run) && run.rng.chance(0.45)) {
    reward.tonic = run.rng.pick(ALL_TONICS).id;
  }
  run.reward = reward;
  run.screen = "reward";
  return reward;
}
