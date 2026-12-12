import { buildEvents } from "./event-factory.js";
export const OMEN_EVENTS = buildEvents("OMEN", [
["The Red Moon","Low and interested.",["Stare: rare, -7 HP",{card:"rare",hp:-7}],["Look away: heal 9",{hp:9}]],
["The Counting Crows","Counting your cards.",["Pay toll: 25, charm",{gold:-25,charm:1}],["Out-count: +40",{gold:40}]],
["The Phase Storm","Thunder on phase 5.",["Shelter: heal 12",{hp:12}],["Catch: TEMPO card",{card:"tempo"}]],
["The Wane Wind","It thins resolve.",["Lean in: WANE card",{card:"wane"}],["Wrap up: heal 10",{hp:10}]],
["The Golden Fog","Coins fall upward.",["Walk in: +65, -5 HP",{gold:65,hp:-5}],["Wait: heal 8",{hp:8}]],
["The Sixth Phase","The moon is full.",["Wish: gain charm",{charm:1}],["Note: upgrade card",{upgrade:1}]],
["The Hungry Dark","It eats ledgers.",["Feed: pay 40, heal 16",{gold:-40,hp:16}],["Feed card: remove, +35",{remove:1,gold:35}]],
["The Silver Rain","Only on phase 4.",["Stand: heal 14",{hp:14}],["Collect: +50 gold",{gold:50}]],
["The Moon's Shadow","Better dressed.",["Trade: gain card",{card:"any"}],["Keep yours: heal 9",{hp:9}]],
["The Distant Bell","For another keeper.",["Answer: gain tonic",{tonic:1}],["Ignore: +30 gold",{gold:30}]],
["The Eclipse Omen","The moon bites itself.",["Watch: MOON card",{card:"moon"}],["Hide: heal 11",{hp:11}]],
["The Last Omen","Only gifts now.",["Accept: charm, 30 gold",{charm:1,gold:30}],["Decline: heal 20",{hp:20}]],
]);
