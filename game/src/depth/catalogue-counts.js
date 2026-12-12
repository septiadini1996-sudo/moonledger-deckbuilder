// Catalogue counts, measured from the data itself for every footer.
import { ALL_CARDS } from "./catalogue-of-240-cards.js";
import { ALL_CHARMS } from "./catalogue-of-96-charms.js";
import { ALL_ENEMIES } from "./catalogue-of-72-enemies.js";
import { ALL_BOSSES } from "./catalogue-of-9-bosses.js";
import { ALL_EVENTS } from "./catalogue-of-48-events.js";
import { ALL_TONICS } from "./catalogue-of-24-tonics.js";
import { ECLIPSES } from "./eclipses-twenty-deep.js";
import { KEEPERS } from "./keepers-three-of-them.js";
import { ROOMS_PER_RUN } from "./floors-three-of-them.js";

export const CATALOGUE = {
  cards: ALL_CARDS.length,
  charms: ALL_CHARMS.length,
  enemies: ALL_ENEMIES.length,
  bosses: ALL_BOSSES.length,
  events: ALL_EVENTS.length,
  tonics: ALL_TONICS.length,
  eclipses: ECLIPSES.length,
  keepers: KEEPERS.length,
  rooms: ROOMS_PER_RUN,
};

export function catalogueFooterText() {
  const c = CATALOGUE;
  return `${c.cards} cards · ${c.charms} charms · ${c.enemies} enemies · ` +
    `${c.bosses} bosses · ${c.events} events · ${c.tonics} tonics · ` +
    `${c.eclipses} eclipses · ${c.keepers} keepers · ${c.rooms} rooms a run`;
}
