// The charm catalogue: 8 houses x 12 charms = 96 charms.
import { WARD_CHARMS } from "./charms-house-of-ward.js";
import { WANE_CHARMS } from "./charms-house-of-wane.js";
import { TEMPO_CHARMS } from "./charms-house-of-tempo.js";
import { GOLD_CHARMS } from "./charms-house-of-gold.js";
import { TIDE_CHARMS } from "./charms-house-of-tide.js";
import { EMBER_CHARMS } from "./charms-house-of-ember.js";
import { THORN_CHARMS } from "./charms-house-of-thorn.js";
import { MOON_CHARMS } from "./charms-house-of-moon.js";

export const CHARM_HOUSES = [
  WARD_CHARMS, WANE_CHARMS, TEMPO_CHARMS, GOLD_CHARMS,
  TIDE_CHARMS, EMBER_CHARMS, THORN_CHARMS, MOON_CHARMS,
];

export const ALL_CHARMS = CHARM_HOUSES.flat();
export const CHARM_BY_ID = new Map(ALL_CHARMS.map((c) => [c.id, c]));
