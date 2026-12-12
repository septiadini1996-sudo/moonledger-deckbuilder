// The bot: a greedy keeper used by selftest and the won-frame staging.
import { newRun, heal } from "./run-state.js";
import { reachableNodes } from "./reachable-nodes.js";
import { enterRoom } from "./enter-a-room.js";
import { leaveRoom } from "./leave-a-room.js";
import { combatVictory } from "./combat-victory.js";
import { applyEventChoice } from "./event-choices.js";
import { upgradeRandomCard } from "./upgrade-a-card.js";
import { botFight } from "./bot-fights.js";
import { takeReward, botShop } from "./bot-shops-and-rewards.js";

export function botRun(seed = "MOON", keeperId = "night-keeper", eclipse = 0) {
  const run = newRun({ seed, keeperId, eclipse });
  let guard = 0;
  while (!run.over && guard++ < 200) {
    const options = reachableNodes(run);
    if (!options.length) break;
    const hurt = run.hp < run.maxHp * 0.55;
    const rank = (n) => n.type === "boss" ? 9 :
      n.type === "hearth" ? (hurt ? 0 : 5) :
      n.type === "chest" ? 1 : n.type === "elite" ? (hurt ? 6 : 2) :
      n.type === "shop" ? 3 : n.type === "event" ? 4 : 5;
    const node = [...options].sort((a, b) => rank(a) - rank(b))[0];
    enterRoom(run, node);
    if (run.screen === "combat") {
      botFight(run);
      if (run.over) break;
      combatVictory(run);
      takeReward(run);
    } else if (run.screen === "reward") {
      takeReward(run);
    } else if (run.screen === "shop") {
      botShop(run);
    } else if (run.screen === "event") {
      applyEventChoice(run, run.hp < run.maxHp * 0.5 ? 1 : 0);
      if (run.over) break;
    } else if (run.screen === "hearth") {
      if (run.hp < run.maxHp * 0.75) heal(run, Math.round(run.maxHp * 0.35));
      else upgradeRandomCard(run);
    }
    leaveRoom(run);
  }
  return run;
}
