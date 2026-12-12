// Stage the map: room 25 of 48, floor 2, the road behind and ahead.
import { newRun } from "../engine/run-state.js";

export function stageMapRoad() {
  const run = newRun({ seed: "MOONLEDGER-COVER" });
  run.floor = 2;
  run.col = 8;
  run.row = 1;
  run.room = 25;
  run.hp = 72;
  run.maxHp = 80;
  run.gold = 480;
  run.deck = new Array(24).fill("warden-0");
  run.path = [
    "fight", "fight", "event", "fight", "chest", "fight", "elite", "shop",
    "fight", "event", "fight", "hearth", "fight", "elite", "hearth", "boss",
    "fight", "event", "fight", "chest", "fight", "elite", "shop", "fight",
    "event",
  ];
  run.bossesBeaten = [run.map[0].boss.id];
  for (let floor = 0; floor < 2; floor++) {
    const lastCol = floor === 0 ? 15 : 8;
    for (let col = 0; col <= lastCol; col++) {
      const column = run.map[floor].columns[col];
      const node = column.find((n) => n.row === 1) || column[0];
      node.chosen = true;
      node.visited = true;
      node.type = run.path[floor * 16 + col] || node.type;
    }
  }
  run.screen = "map";
  return run;
}
