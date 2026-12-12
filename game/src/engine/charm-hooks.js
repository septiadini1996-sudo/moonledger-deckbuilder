// Charm hooks: what the passive relics actually do.
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";

export function charmValue(run, hook) {
  let total = 0;
  for (const id of run.charms) {
    const charm = CHARM_BY_ID.get(id);
    if (charm && charm.hook === hook) total += charm.value;
  }
  return total;
}

export function tonicSlots(run) {
  return 3 + charmValue(run, "tonicSlot");
}

export function shopPrice(run, base) {
  const discount = Math.min(60, charmValue(run, "discount"));
  return Math.max(5, Math.round(base * (1 - discount / 100)));
}
