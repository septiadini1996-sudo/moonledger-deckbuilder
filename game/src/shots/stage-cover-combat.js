// Stage the cover combat: room 26, three scheduled intents, one plan.
import { newRun } from "../engine/run-state.js";
import { ENEMY_BY_ID } from "../depth/catalogue-of-72-enemies.js";

export function stageCoverCombat() {
  const run = newRun({ seed: "MOONLEDGER-COVER" });
  run.floor = 2;
  run.col = 9;
  run.row = 1;
  run.room = 26;
  run.hp = 72;
  run.maxHp = 80;
  run.gold = 480;
  run.deck = [
    "ember-2", "ember-4", "warden-0-moonlit", "wane-3", "ledger-11",
    "thorn-10", "warden-0", "warden-1", "ember-1", "ember-1",
    "wane-0", "tempo-0", "tide-0", "thorn-0", "moon-0",
    "moon-1", "warden-3", "wane-1", "tempo-1", "tide-1",
    "ember-3", "ledger-1", "thorn-1", "moon-2",
  ];
  run.charms = ["ward-charm-0", "wane-charm-0", "tempo-charm-0", "gold-charm-0",
    "tide-charm-0", "ember-charm-0", "thorn-charm-0", "moon-charm-0"];
  run.tonics = ["tonic-first-0", "tonic-first-3", "tonic-second-1"];
  const wolf = { ...ENEMY_BY_ID.get("wolf-0"), hp: 33, maxHp: 33, ward: 0,
    wane: 0, buff: 0, patternIdx: 1, dead: false,
    intent: { kind: "strike", amount: 7, phase: 4, resolved: false } };
  const owl = { ...ENEMY_BY_ID.get("owl-0"), hp: 20, maxHp: 20, ward: 0,
    wane: 0, buff: 0, patternIdx: 2, dead: false,
    intent: { kind: "strike", amount: 6, phase: 3, resolved: false } };
  const fox = { ...ENEMY_BY_ID.get("fox-0"), hp: 9, maxHp: 22, ward: 0,
    wane: 2, buff: 0, patternIdx: 1, dead: false,
    intent: { kind: "steal", amount: 6, phase: 6, resolved: false } };
  run.combat = {
    node: { type: "fight", col: 9, row: 1 },
    enemies: [wolf, owl, fox],
    drawPile: run.deck.slice(6, 18),
    hand: ["ember-4", "warden-0-moonlit", "wane-3", "ledger-11", "thorn-10"],
    discard: run.deck.slice(18, 24),
    exhaust: [],
    energy: 2, maxEnergy: 3, phase: 1, turn: 3,
    ward: 7, strength: 0, riposte: 0, energyNext: 0,
    firstHitUsed: true, over: false, log: [],
    playing: { cardId: "ember-2", targetIndex: 2 },
    floaters: [],
  };
  run.screen = "combat";
  return run;
}
