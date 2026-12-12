// Shrine events: the moon trades fairly, never kindly.
import { buildEvents } from "./event-factory.js";
export const SHRINE_EVENTS = buildEvents("SHRINE", [
["The Coin Shrine","TAKE, AND BE COUNTED.",["Take 60 gold",{gold:60}],["Leave 20 gold, heal 12",{gold:-20,hp:12}]],
["The Phase Altar","Six candles, one lit.",["Blow: gain a charm",{charm:1}],["Pray: heal 15",{hp:15}]],
["The Wane Fountain","The water thins all it touches.",["Drink: lose 6 HP, gain a rare card",{hp:-6,card:"rare"}],["Fill a tonic instead",{tonic:1}]],
["The Ledger Stone","Your name carved twice; one is wrong.",["Cross out a card",{remove:1}],["Cross out 40 gold: upgrade",{gold:-40,upgrade:1}]],
["The Quiet Bell","It rings for keepers who wait.",["Wait: heal 10",{hp:10}],["Ring it: gain 45 gold",{gold:45}]],
["The Moon Mirror","Your reflection plays an unknown card.",["Learn it: gain a card",{card:"any"}],["Shatter it: gain 50 gold",{gold:50}]],
["The Phase Garden","Flowers open phase 3, close phase 6.",["Pick one: gain a tonic",{tonic:1}],["Rest among them: heal 14",{hp:14}]],
["The Debt Shrine","Every keeper owes the moon one thing.",["Pay 35 gold, upgrade a card",{gold:-35,upgrade:1}],["Refuse: lose 8 HP",{hp:-8}]],
["The Silver Stair","Steps one to six; the seventh missing.",["Climb: gain a charm",{charm:1}],["Descend: gain 55 gold",{gold:55}]],
["The Warden's Shrine","A shield, warm as a held hand.",["Take the shield: +8 max HP",{maxHp:8}],["Leave an offering: heal 16",{hp:16}]],
["The Eclipse Font","Black water, perfectly still.",["Drink deep: lose 10 HP, gain a charm",{hp:-10,charm:1}],["Sip: heal 8",{hp:8}]],
["The Last Shrine","Only a ledger, open to your page.",["Sign: gain 70 gold",{gold:70}],["Tear the page: remove a card",{remove:1}]],
]);
