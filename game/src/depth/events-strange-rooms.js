import { buildEvents } from "./event-factory.js";
export const STRANGE_EVENTS = buildEvents("STRANGE", [
["The Room of Clocks","All show phase 6. All tick.",["Smash one: +45 gold",{gold:45}],["Wind one: gain tonic",{tonic:1}]],
["The Upside-Down Library","Books fall upward, politely.",["Catch one: gain card",{card:"any"}],["Read ceiling: heal 11",{hp:11}]],
["The Gold Vault","The door is open. The ledger watches.",["Take 80 gold, -9 HP",{gold:80,hp:-9}],["Take 30 gold only",{gold:30}]],
["The Phase Elevator","Buttons one to six, all pressed.",["Ride up: gain charm",{charm:1}],["Ride down: heal 13",{hp:13}]],
["The Mirror Corridor","Your reflection is one phase ahead.",["Follow it: upgrade card",{upgrade:1}],["Turn back: +35 gold",{gold:35}]],
["The Room of Moths","They ate the curtains and schedule.",["Feed card: remove, heal 14",{remove:1,hp:14}],["Shoo them: +30 gold",{gold:30}]],
["The Sunken Ballroom","Music under the floorboards.",["Dance: heal 15",{hp:15}],["Search floor: +55 gold",{gold:55}]],
["The Ledger Vault","Every run, filed by moonlight.",["Read file: gain rare card",{card:"rare"}],["Burn file: remove, +30 gold",{remove:1,gold:30}]],
["The Phase Greenhouse","Plants grow a year per phase.",["Harvest: gain two tonics",{tonic:2}],["Plant gold: pay 30, charm",{gold:-30,charm:1}]],
["The Room With No Phase","Time waits politely outside.",["Rest: heal 18",{hp:18}],["Train: upgrade card",{upgrade:1}]],
["The Inverted Stair","Down is up; the boss is closer.",["Climb down: +60 gold",{gold:60}],["Climb up: heal 10",{hp:10}]],
["The Final Door","Locked with a ledger, not a key.",["Balance: pay 50, gain charm",{gold:-50,charm:1}],["Knock: heal 12",{hp:12}]],
]);
