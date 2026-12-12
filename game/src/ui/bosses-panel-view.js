import{figureFor}from"../art/figure-registry.js"
import{cardById}from"../depth/catalogue-of-240-cards.js"
import{CHARM_BY_ID}from"../depth/catalogue-of-96-charms.js"
import{cardIcon,charmMark}from"./card-view.js"
import{burstBadge}from"../art/phase-moons.js"
export function bossesPanel(bk){
const cells=bk.map.map(({boss})=>[
`<div class=boss-cell><span class=boss-burst>${burstBadge(104,"gold")}</span>`+
`<div style="width:44px;margin:0 auto;border-bottom:3px solid #c9a24d99;position:relative">`+
figureFor(boss.art,boss.hue,{boss:true,label:boss.name})+"</div>",
`<div class=boss-name>${boss.name}</div>`,
(bk.bossesBeaten.includes(boss.id)?'<span class=beaten-tag>BEATEN</span>':"")+"</div>"
].join("\n")).join("")
const minis=bk.deck.map(id=>{
const card=cardById(id)
const glow=card.upgraded?' style="border-color:#c9962a;box-shadow:0 0 7px #e8b64c"':""
return`<span class="mini-card fam-${card.family.toLowerCase()}" title="${card.name}"${glow}>`+
cardIcon(card.family,20)+`<i class="mini-cost c${Math.min(card.cost,4)}">${card.cost}</i>`+
`<b>${card.amount}</b></span>`}).join("")
const marks=bk.charms.map(id=>charmMark(CHARM_BY_ID.get(id),19)).join("")
return[`<div class="ledger-panel paper"><h3>THE BOSSES · ${bk.bossesBeaten.length} OF 3 BEATEN</h3><div class=boss-row>${cells}</div>`,
`<h3 style="margin-top:8px;white-space:nowrap">THE DECK · ${bk.deck.length} CARDS · ${bk.charms.length} CHARMS</h3>`,
`<div class=deck-grid>${minis}</div><div style="font-size:19px;margin-top:6px">${marks}</div></div>`
].join("\n")}
