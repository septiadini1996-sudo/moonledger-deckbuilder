// Gain a charm: duplicates sell, max-HP charms heal on pickup.
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";

export function gainCharm(run, charmId) {
  if (run.charms.includes(charmId)) {
    run.gold += 40;
    return "duplicate charm sold for 40 gold";
  }
  run.charms.push(charmId);
  const charm = CHARM_BY_ID.get(charmId);
  if (charm.hook === "maxHp") {
    run.maxHp += charm.value;
    run.hp += charm.value;
  }
  return `gained ${charm.name}`;
}
