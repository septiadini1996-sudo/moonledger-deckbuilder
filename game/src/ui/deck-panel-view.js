import{cardById}from"../depth/catalogue-of-240-cards.js"
import{COIN}from"../art/room-icons.js"
export function deckPanelView(bk){
const tally=key=>{
const counts={}
for(const id of bk.deck){
const card=cardById(id)
counts[card[key]]=(counts[card[key]]??0)+1}
return Object.entries(counts).sort((a,b)=>b[1]-a[1])}
const families=tally("family")
.map(([family,count])=>`<div class=mix-line>● ${family} ${count}</div>`).join("")
const plans=tally("plan").map(([plan,count])=>`${plan} ${count}`).join(" · ")
return[`<div class="deck-panel paper"><h3>YOUR DECK</h3>`,
`<div class=deck-count>${bk.deck.length} cards</div>${families}`,
`<div class=mix-line style=margin-top:8px><b>PLANS</b><br>${plans}</div>`,
`<div class=mix-line>${COIN} ${bk.gold} · HP ${bk.hp}/${bk.maxHp}</div>`,
`<div class=mix-line>Charms ${bk.charms.length} · Tonics ${bk.tonics.length}</div></div>`
].join("\n")}
