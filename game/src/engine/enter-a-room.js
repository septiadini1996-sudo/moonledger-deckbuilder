// Enter a room: fight, elite, boss, shop, event, hearth or chest.
import { ALL_EVENTS } from "../depth/catalogue-of-48-events.js";
import { ALL_CHARMS } from "../depth/catalogue-of-96-charms.js";
import { startCombat } from "./combat-start.js";
import { rollRewardCards } from "./reward-choices.js";
import { stockShop } from "./shop-stock.js";
import { currentRoomNumber, gainGold } from "./run-state.js";

export function enterRoom(run, node) {
  run.col = node.col;
  run.row = node.row;
  node.visited = true;
  node.chosen = true;
  run.room = currentRoomNumber(run);
  run.stats.roomsWalked = run.room;
  run.path.push(node.type);
  if (node.type === "fight" || node.type === "elite" || node.type === "boss") {
    startCombat(run, node);
  } else if (node.type === "shop") {
    run.shop = stockShop(run);
    run.screen = "shop";
  } else if (node.type === "event") {
    run.event = run.rng.pick(ALL_EVENTS);
    run.screen = "event";
  } else if (node.type === "hearth") {
    run.screen = "hearth";
  } else if (node.type === "chest") {
    const fresh = ALL_CHARMS.filter((c) => !run.charms.includes(c.id));
    run.reward = {
      gold: 0, cards: rollRewardCards(run),
      charm: fresh.length ? run.rng.pick(fresh).id : null, tonic: null, chest: true,
    };
    gainGold(run, 35);
    run.screen = "reward";
  }
  return run.screen;
}
