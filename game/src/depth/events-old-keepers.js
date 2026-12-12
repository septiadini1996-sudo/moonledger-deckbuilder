import { buildEvents } from "./event-factory.js";
export const KEEPER_EVENTS = buildEvents("KEEPER", [
["The Retired Keeper","Counts on her fingers.",["Buy map: 30, charm",{gold:-30,charm:1}],["Share tea: heal 10",{hp:10}]],
["The Card Mender","Glue, thread, moon.",["Mend: upgrade card",{upgrade:1}],["Sell: remove, +40",{remove:1,gold:40}]],
["The Tonic Brewer","Labelled by phase.",["Buy tonic: 25 gold",{gold:-25,tonic:1}],["Taste: heal 7",{hp:7}]],
["The Gold Counter","Weighs your purse.",["Count: +35 gold",{gold:35}],["Hide it: heal 5",{hp:5}]],
["The Phase Teacher","Never stand on 6.",["Lesson: gain card",{card:"any"}],["Skip: +30 gold",{gold:30}]],
["The Wane Gardener","Roses rot on time.",["Cutting: WANE card",{card:"wane"}],["Prune: heal 12",{hp:12}]],
["The Night Pedlar","Half price, haunted.",["Buy charm: 60",{gold:-60,charm:1}],["Buy tonic: 20",{gold:-20,tonic:1}]],
["The Old Wolf","His teeth remember.",["Feed: heal 9",{hp:9}],["Wrestle: -6 HP, rare",{hp:-6,card:"rare"}]],
["The Ledger Widow","Collects moon debts.",["Settle: pay 45, heal 18",{gold:-45,hp:18}],["Negotiate: +25",{gold:25}]],
["The Moon Cartographer","Maps of unhappened rooms.",["Buy map: 35, charm",{gold:-35,charm:1}],["Ask way: heal 8",{hp:8}]],
["The Keeper of Keys","Every key opens.",["Buy key: 50, rare",{gold:-50,card:"rare"}],["Borrow: +40 gold",{gold:40}]],
["The First Keeper","The first page is hers.",["Secret: upgrade two",{upgrade:2}],["Bow: heal 20",{hp:20}]],
]);
