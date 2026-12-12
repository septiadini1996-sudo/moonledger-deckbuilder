import { buildEvents } from "./event-factory.js";
export const KEEPER_EVENTS = buildEvents("KEEPER", [
["The Retired Keeper","She counts phases on her fingers.",["Buy map: 30 gold, gain charm",{gold:-30,charm:1}],["Share tea: heal 10",{hp:10}]],
["The Card Mender","Glue, thread, a magnifying moon.",["Mend: upgrade card",{upgrade:1}],["Sell card: remove, +40 gold",{remove:1,gold:40}]],
["The Tonic Brewer","Bottles labelled by phase.",["Buy tonic: 25 gold",{gold:-25,tonic:1}],["Taste free: heal 7",{hp:7}]],
["The Gold Counter","He weighs your purse untouched.",["Let him count: +35 gold",{gold:35}],["Hide it: heal 5",{hp:5}]],
["The Phase Teacher","Lesson one: never stand on phase 6.",["Lesson: gain card",{card:"any"}],["Skip class: +30 gold",{gold:30}]],
["The Wane Gardener","Her roses rot on schedule.",["Cutting: gain WANE card",{card:"wane"}],["Help prune: heal 12",{hp:12}]],
["The Night Pedlar","Half price, slightly haunted.",["Buy charm: 60 gold",{gold:-60,charm:1}],["Buy tonic: 20 gold",{gold:-20,tonic:1}]],
["The Old Wolf","Retired. His teeth remember.",["Feed him: heal 9",{hp:9}],["Wrestle: -6 HP, gain rare card",{hp:-6,card:"rare"}]],
["The Ledger Widow","She collects debts the moon forgot.",["Settle: pay 45, heal 18",{gold:-45,hp:18}],["Negotiate: +25 gold",{gold:25}]],
["The Moon Cartographer","Her maps show rooms not yet happened.",["Buy map: 35 gold, gain charm",{gold:-35,charm:1}],["Ask way: heal 8",{hp:8}]],
["The Keeper of Keys","Every key opens something.",["Buy key: 50 gold, rare card",{gold:-50,card:"rare"}],["Borrow one: +40 gold",{gold:40}]],
["The First Keeper","The ledger's first page is hers.",["Her secret: upgrade two",{upgrade:2}],["Bow, leave: heal 20",{hp:20}]],
]);
