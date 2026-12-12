// Old keeper events: advice, trades and small mercies.
import { buildEvents } from "./event-factory.js";
export const KEEPER_EVENTS = buildEvents("KEEPER", [
["The Retired Keeper","She counts phases on her fingers, out of habit.",["Buy her map: 30 gold, gain a charm",{gold:-30,charm:1}],["Share tea: heal 10",{hp:10}]],
["The Card Mender","Glue, thread, and a magnifying moon.",["Mend a card: upgrade one",{upgrade:1}],["Sell him a card: remove one, +40 gold",{remove:1,gold:40}]],
["The Tonic Brewer","Bottles labelled by phase, not by flavour.",["Buy a tonic: 25 gold",{gold:-25,tonic:1}],["Taste free: heal 7",{hp:7}]],
["The Gold Counter","He weighs your purse without touching it.",["Let him count: gain 35 gold",{gold:35}],["Hide it: heal 5",{hp:5}]],
["The Phase Teacher","Lesson one: never stand on phase 6.",["Take the lesson: gain a card",{card:"any"}],["Skip class: gain 30 gold",{gold:30}]],
["The Wane Gardener","Her roses rot beautifully, on schedule.",["Take a cutting: gain a WANE card",{card:"wane"}],["Help prune: heal 12",{hp:12}]],
["The Night Pedlar","Half price, slightly haunted.",["Buy a charm: 60 gold",{gold:-60,charm:1}],["Buy a tonic: 20 gold",{gold:-20,tonic:1}]],
["The Old Wolf","Retired. Mostly. His teeth remember.",["Feed him: heal 9",{hp:9}],["Wrestle him: lose 6 HP, gain a rare card",{hp:-6,card:"rare"}]],
["The Ledger Widow","She collects debts the moon forgot.",["Settle: pay 45 gold, heal 18",{gold:-45,hp:18}],["Negotiate: gain 25 gold",{gold:25}]],
["The Moon Cartographer","Her maps show rooms not yet happened.",["Buy a map: 35 gold, gain a charm",{gold:-35,charm:1}],["Ask the way: heal 8",{hp:8}]],
["The Keeper of Keys","Every key opens something. He will not say what.",["Buy a key: 50 gold, gain a rare card",{gold:-50,card:"rare"}],["Borrow one: gain 40 gold",{gold:40}]],
["The First Keeper","The ledger's first page is her handwriting.",["Ask her secret: upgrade two cards",{upgrade:2}],["Bow and leave: heal 20",{hp:20}]],
]);
