// The tonic catalogue: 2 shelves x 12 tonics = 24 tonics.
import { FIRST_SHELF_TONICS } from "./tonics-first-shelf.js";
import { SECOND_SHELF_TONICS } from "./tonics-second-shelf.js";

export const ALL_TONICS = [...FIRST_SHELF_TONICS, ...SECOND_SHELF_TONICS];
export const TONIC_BY_ID = new Map(ALL_TONICS.map((t) => [t.id, t]));
