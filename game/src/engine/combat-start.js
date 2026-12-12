// Combat start: draw the hand, schedule every intent, turn phase 1.
import { enemiesForFloor } from "../depth/catalogue-of-72-enemies.js";
import { charmValue } from "./charm-hooks.js";
import { drawCards } from "./draw-cards.js";
import { makeEnemy } from "./make-an-enemy.js";

export function startCombat(run, node) {
  const floorMap = run.map[run.floor - 1];
  let enemies;
  if (node.type === "boss") {
    enemies = [makeEnemy(run, floorMap.boss, true)];
    enemies[0].isBoss = true;
  } else {
    const pool = enemiesForFloor(run.floor);
    const count = node.type === "elite" ? 2 :
      run.floor === 1 && node.col < 6 ? 2 : run.rng.range(2, 3);
    enemies = [];
    for (let i = 0; i < count; i++) {
      enemies.push(makeEnemy(run, run.rng.pick(pool), node.type === "elite"));
    }
  }
  run.combat = {
    node, enemies,
    drawPile: run.rng.shuffle(run.deck),
    hand: [], discard: [], exhaust: [],
    energy: run.keeper.energy, maxEnergy: run.keeper.energy,
    phase: 1, turn: 1, ward: charmValue(run, "startWard"),
    strength: 0, riposte: 0, energyNext: 0,
    firstHitUsed: false, over: false, log: [],
    playing: null, floaters: [],
  };
  drawCards(run, 5 + charmValue(run, "drawPlus"));
  const delay = charmValue(run, "delayFirst");
  if (delay > 0 && enemies[0]) enemies[0].intent.phase += delay;
  run.screen = "combat";
  return run.combat;
}
