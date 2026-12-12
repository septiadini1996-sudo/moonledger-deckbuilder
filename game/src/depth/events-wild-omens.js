import { buildEvents } from "./event-factory.js";
export const OMEN_EVENTS = buildEvents("OMEN", [
["The Red Moon","It hangs low and interested.",["Stare back: rare card, -7 HP",{card:"rare",hp:-7}],["Look away: heal 9",{hp:9}]],
["The Counting Crows","They count your cards aloud.",["Pay toll: 25 gold, charm",{gold:-25,charm:1}],["Out-count them: +40 gold",{gold:40}]],
["The Phase Storm","Lightning phase 2, thunder phase 5.",["Shelter: heal 12",{hp:12}],["Catch lightning: TEMPO card",{card:"tempo"}]],
["The Wane Wind","It thins coats, doors, resolve.",["Lean in: gain WANE card",{card:"wane"}],["Wrap up: heal 10",{hp:10}]],
["The Golden Fog","Inside, coins fall upward.",["Walk in: +65 gold, -5 HP",{gold:65,hp:-5}],["Wait it out: heal 8",{hp:8}]],
["The Sixth Phase","For a moment, the moon is full.",["Wish: gain charm",{charm:1}],["Note it: upgrade card",{upgrade:1}]],
["The Hungry Dark","It eats light, then ledgers.",["Feed gold: pay 40, heal 16",{gold:-40,hp:16}],["Feed card: remove, +35 gold",{remove:1,gold:35}]],
["The Silver Rain","It falls only on phase 4.",["Stand in it: heal 14",{hp:14}],["Collect it: +50 gold",{gold:50}]],
["The Moon's Shadow","Taller than you, better dressed.",["Trade places: gain card",{card:"any"}],["Keep your own: heal 9",{hp:9}]],
["The Distant Bell","It rings for another keeper.",["Answer it: gain tonic",{tonic:1}],["Ignore it: +30 gold",{gold:30}]],
["The Eclipse Omen","The moon bites itself.",["Watch: gain MOON card",{card:"moon"}],["Hide: heal 11",{hp:11}]],
["The Last Omen","No more warnings. Only gifts.",["Accept: charm and 30 gold",{charm:1,gold:30}],["Decline: heal 20",{hp:20}]],
]);
