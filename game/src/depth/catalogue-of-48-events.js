// The event catalogue: 4 kinds x 12 events = 48 events.
import { SHRINE_EVENTS } from "./events-moon-shrines.js";
import { KEEPER_EVENTS } from "./events-old-keepers.js";
import { STRANGE_EVENTS } from "./events-strange-rooms.js";
import { OMEN_EVENTS } from "./events-wild-omens.js";

export const EVENT_KINDS = [SHRINE_EVENTS, KEEPER_EVENTS, STRANGE_EVENTS, OMEN_EVENTS];
export const ALL_EVENTS = EVENT_KINDS.flat();
