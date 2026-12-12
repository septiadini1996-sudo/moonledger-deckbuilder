import { buildEvents } from "./event-factory.js";
export const STRANGE_EVENTS = buildEvents("STRANGE", [
["The Room of Clocks","All show phase 6.",["Smash: +45 gold",{gold:45}],["Wind: gain tonic",{tonic:1}]],
["The Upside-Down Library","Books fall upward.",["Catch: gain card",{card:"any"}],["Read: heal 11",{hp:11}]],
["The Gold Vault","The ledger watches.",["Take 80, -9 HP",{gold:80,hp:-9}],["Take 30 only",{gold:30}]],
["The Phase Elevator","All buttons pressed.",["Ride up: charm",{charm:1}],["Ride down: heal 13",{hp:13}]],
["The Mirror Corridor","One phase ahead.",["Follow: upgrade",{upgrade:1}],["Turn back: +35",{gold:35}]],
["The Room of Moths","They ate the schedule.",["Feed card: remove, heal 14",{remove:1,hp:14}],["Shoo: +30 gold",{gold:30}]],
["The Sunken Ballroom","Music below.",["Dance: heal 15",{hp:15}],["Search: +55 gold",{gold:55}]],
["The Ledger Vault","Filed by moonlight.",["Read: rare card",{card:"rare"}],["Burn: remove, +30",{remove:1,gold:30}]],
["The Phase Greenhouse","A year per phase.",["Harvest: two tonics",{tonic:2}],["Plant: pay 30, charm",{gold:-30,charm:1}]],
["The Room With No Phase","Time waits outside.",["Rest: heal 18",{hp:18}],["Train: upgrade",{upgrade:1}]],
["The Inverted Stair","The boss is closer.",["Climb down: +60",{gold:60}],["Climb up: heal 10",{hp:10}]],
["The Final Door","Locked with a ledger.",["Balance: pay 50, charm",{gold:-50,charm:1}],["Knock: heal 12",{hp:12}]],
]);
