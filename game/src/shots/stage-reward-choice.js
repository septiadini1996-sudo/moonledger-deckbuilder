// Stage the reward: add 1 of 3, each labelled by its plan.
import { newRun } from "../engine/run-state.js";

export function stageRewardChoice() {
  const run = newRun({ seed: "MOONLEDGER-REWARD" });
  run.floor = 1;
  run.col = 5;
  run.row = 1;
  run.room = 6;
  run.hp = 74;
  run.maxHp = 80;
  run.gold = 161;
  run.deck = [
    "moon-0", "warden-0", "warden-0", "warden-1", "ember-1", "ember-1",
    "ledger-0", "tempo-0", "tide-0", "thorn-0", "ember-3", "tempo-1",
  ];
  run.reward = {
    gold: 24,
    cards: ["wane-3", "moon-3", "ember-9"],
    charm: null, tonic: null,
  };
  run.screen = "reward";
  return run;
}
