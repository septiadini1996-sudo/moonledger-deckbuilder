import { buildEvents } from "./event-factory.js";
export const SHRINE_EVENTS = buildEvents("SHRINE", [
["The Coin Shrine","TAKE, AND BE COUNTED.",["Take 60 gold",{gold:60}],["Leave 20 gold, heal 12",{gold:-20,hp:12}]],
["The Phase Altar","Six candles, one lit.",["Blow: gain charm",{charm:1}],["Pray: heal 15",{hp:15}]],
["The Wane Fountain","Water that thins.",["Drink: -6 HP, rare card",{hp:-6,card:"rare"}],["Fill a tonic",{tonic:1}]],
["The Ledger Stone","Your name, carved twice.",["Cross out a card",{remove:1}],["Pay 40: upgrade",{gold:-40,upgrade:1}]],
["The Quiet Bell","For keepers who wait.",["Wait: heal 10",{hp:10}],["Ring: gain 45 gold",{gold:45}]],
["The Moon Mirror","Your reflection plays.",["Learn: gain card",{card:"any"}],["Shatter: gain 50 gold",{gold:50}]],
["The Phase Garden","Open 3, close 6.",["Pick: gain tonic",{tonic:1}],["Rest: heal 14",{hp:14}]],
["The Debt Shrine","All owe the moon.",["Pay 35, upgrade",{gold:-35,upgrade:1}],["Refuse: lose 8 HP",{hp:-8}]],
["The Silver Stair","The seventh is missing.",["Climb: gain charm",{charm:1}],["Descend: gain 55 gold",{gold:55}]],
["The Warden's Shrine","A shield, warm.",["Take: +8 max HP",{maxHp:8}],["Offering: heal 16",{hp:16}]],
["The Eclipse Font","Black, still water.",["Drink: -10 HP, charm",{hp:-10,charm:1}],["Sip: heal 8",{hp:8}]],
["The Last Shrine","Open to your page.",["Sign: gain 70 gold",{gold:70}],["Tear page: remove",{remove:1}]],
]);
