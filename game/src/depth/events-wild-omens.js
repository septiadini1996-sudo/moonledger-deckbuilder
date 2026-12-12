// Omen events: the night warns you, for a price.
import { buildEvents } from "./event-factory.js";
export const OMEN_EVENTS = buildEvents("OMEN", [
["The Red Moon","It hangs low and interested.",["Stare back: gain a rare card, lose 7 HP",{card:"rare",hp:-7}],["Look away: heal 9",{hp:9}]],
["The Counting Crows","They count your cards aloud. Accurately.",["Pay the toll: 25 gold, gain a charm",{gold:-25,charm:1}],["Out-count them: gain 40 gold",{gold:40}]],
["The Phase Storm","Lightning phase 2, thunder phase 5.",["Shelter: heal 12",{hp:12}],["Catch lightning: gain a TEMPO card",{card:"tempo"}]],
["The Wane Wind","It thins coats, doors and resolve.",["Lean into it: gain a WANE card",{card:"wane"}],["Wrap up: heal 10",{hp:10}]],
["The Golden Fog","Inside, coins fall upward.",["Walk in: gain 65 gold, lose 5 HP",{gold:65,hp:-5}],["Wait it out: heal 8",{hp:8}]],
["The Sixth Phase","For a moment, the moon is full.",["Make a wish: gain a charm",{charm:1}],["Make a note: upgrade a card",{upgrade:1}]],
["The Hungry Dark","It eats light first, then ledgers.",["Feed it gold: pay 40, heal 16",{gold:-40,hp:16}],["Feed it a card: remove one, +35 gold",{remove:1,gold:35}]],
["The Silver Rain","It falls only on phase 4, only here.",["Stand in it: heal 14",{hp:14}],["Collect it: gain 50 gold",{gold:50}]],
["The Moon's Shadow","Taller than you, better dressed.",["Trade places: gain a card",{card:"any"}],["Keep your own: heal 9",{hp:9}]],
["The Distant Bell","It rings for another floor's keeper.",["Answer it: gain a tonic",{tonic:1}],["Ignore it: gain 30 gold",{gold:30}]],
["The Eclipse Omen","The moon bites itself, thoughtfully.",["Watch: gain a MOON card",{card:"moon"}],["Hide: heal 11",{hp:11}]],
["The Last Omen","No more warnings. Only gifts.",["Accept: gain a charm and 30 gold",{charm:1,gold:30}],["Decline: heal 20",{hp:20}]],
]);
