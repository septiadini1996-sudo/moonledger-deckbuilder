// Map generation: 3 floors x 16 columns, branching roads, boss last.
import { FLOORS } from "../depth/floors-three-of-them.js";
import { bossForFloor } from "../depth/catalogue-of-9-bosses.js";

const TYPE_WEIGHTS = [
  ["fight", 46], ["elite", 10], ["event", 16],
  ["shop", 9], ["hearth", 9], ["chest", 10],
];

function pickType(rng, col) {
  if (col === 0) return "fight";
  if (col === 14) return "hearth";
  if (col === 15) return "boss";
  let roll = rng.range(1, 100);
  for (const [type, weight] of TYPE_WEIGHTS) {
    roll -= weight;
    if (roll <= 0) return type;
  }
  return "fight";
}

export function generateMap(rng) {
  return FLOORS.map((floor) => {
    const columns = [];
    for (let col = 0; col < 16; col++) {
      const rows = col === 0 || col === 15 ? [1] :
        rng.shuffle([0, 1, 2]).slice(0, rng.range(2, 3)).sort();
      columns.push(rows.map((row) => ({
        floor: floor.n, col, row,
        room: (floor.n - 1) * 16 + col + 1,
        type: pickType(rng, col),
        visited: false, chosen: false,
      })));
    }
    return {
      floor: floor.n, name: floor.name, short: floor.short,
      columns, boss: bossForFloor(floor.n, rng),
    };
  });
}
