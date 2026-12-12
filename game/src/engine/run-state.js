// Run state: one keeper, one deck, 48 rooms, one ledger.
import { makeRng, seedCode } from "../core/seeded-rng.js";
import { KEEPERS } from "../depth/keepers-three-of-them.js";
import { generateMap } from "./map-generation.js";
import { gainCharm } from "./gain-a-charm.js";

export function newRun({ keeperId = "night-keeper", eclipse = 0, seed = "MOON", runNumber = 1 } = {}) {
  const keeper = KEEPERS.find((k) => k.id === keeperId) || KEEPERS[0];
  const rng = makeRng(`${seed}-${keeperId}-${eclipse}`);
  const run = {
    seed, seedCode: seedCode(makeRng(seed)), runNumber,
    keeper, eclipse, rng,
    floor: 1, col: -1, row: 1, room: 0,
    hp: keeper.hp, maxHp: keeper.hp, gold: keeper.gold,
    deck: [...keeper.deck], charms: [], tonics: ["tonic-first-0"],
    map: generateMap(rng),
    path: [], bossesBeaten: [], screen: "map",
    combat: null, reward: null, shop: null, event: null,
    message: "", over: false, won: false,
    stats: {
      roomsWalked: 0, fightsWon: 0, elitesBeaten: 0, felled: 0,
      pushedPast: 0, damageDealt: 0, waneDamage: 0, phasesTurned: 0,
      cardsPlayed: 0, hpTaken: 0, goldEarned: 0, theftsFoiled: 0,
    },
  };
  gainCharm(run, keeper.charm);
  run.hp = run.maxHp;
  return run;
}

export function currentRoomNumber(run) {
  return (run.floor - 1) * 16 + run.col + 1;
}

export function heal(run, amount) {
  const before = run.hp;
  run.hp = Math.min(run.maxHp, run.hp + amount);
  return run.hp - before;
}

export function gainGold(run, amount) {
  run.gold += amount;
  if (amount > 0) run.stats.goldEarned += amount;
}
