import{figureFor}from"../art/figure-registry.js"
import{cardById}from"../depth/catalogue-of-240-cards.js"
import{CHARM_BY_ID}from"../depth/catalogue-of-96-charms.js"
import{cardIcon,charmMark}from"./card-view.js"
export function bossesPanel(run){
const portraits=run.map.map(({boss})=>
`<figure class=boss-portrait><div class=boss-figure>`+
figureFor(boss.art,boss.hue,{boss:true,label:boss.name})+
`</div><figcaption>${boss.name}</figcaption>`+
(run.bossesBeaten.includes(boss.id)
?'<span class=beaten-tag>BEATEN</span>':"")+"</figure>").join("")
const minis=run.deck.map(id=>{
const card=cardById(id)
const glow=card.upgraded
?' style="border-color:#c9962a;box-shadow:0 0 7px #e8b64c"':""
return`<span class="mini-card fam-${card.family.toLowerCase()}"`+
` title="${card.name}"${glow}>${cardIcon(card.family,20)}`+
`<i class="mini-cost c${Math.min(card.cost,4)}">${card.cost}</i>`+
`<b>${card.amount}</b></span>`}).join("")
const chips=run.charms.slice(0,6).map(id=>{
const charm=CHARM_BY_ID.get(id)
return`<span class=charm-chip title="${charm.name}">`+
`${charmMark(charm,24)}<b>${charm.name.split(" ")[0]}</b></span>`}).join("")
+(run.charms.length>6?`<span class=charm-chip><b>+${run.charms.length-6} more</b></span>`:"")
return`<div class="ledger-panel paper">`+
`<h3>THE BOSSES · ${run.bossesBeaten.length} OF 3 BEATEN</h3>`+
`<div class=boss-row>${portraits}</div>`+
`<h3 class=deck-heading>THE DECK · ${run.deck.length} CARDS · ${run.charms.length} CHARMS</h3>`+
`<div class=deck-grid>${minis}</div>`+
`<div class=charm-row>${chips}</div></div>`}
