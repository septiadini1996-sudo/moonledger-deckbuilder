import{nightBackdrop}from"../art/night-backdrop.js"
import{cardById}from"../depth/catalogue-of-240-cards.js"
import{CHARM_BY_ID}from"../depth/catalogue-of-96-charms.js"
import{TONIC_BY_ID}from"../depth/catalogue-of-24-tonics.js"
import{planLabel}from"../engine/reward-choices.js"
import{cardView,charmMark}from"./card-view.js"
import{tonicMark}from"../art/room-icons.js"
import{deckPanelView}from"./deck-panel-view.js"
import{catalogueFooterView}from"./catalogue-footer-view.js"
import{burstBadge}from"../art/phase-moons.js"
export function rewardScreen(bk){
const offer=bk.reward
const cells=offer.cards.map((id,index)=>{
const card=cardById(id)
const halo=index===1
?`<span class=choice-burst>${burstBadge(364,"gold")}</span>`:""
return`<div class=choice-cell>${halo}`+
`<button type=button data-action=reward-card data-index=${index} `+
`style="background:none;border:none;cursor:pointer;padding:0;position:relative">`+
cardView(card,{large:true})+"</button>"+
`<div class=plan-label><kbd>${index+1}</kbd> ${planLabel(bk,card)}</div></div>`}).join("")
const charm=offer.charm?CHARM_BY_ID.get(offer.charm):null
const tonic=offer.tonic?TONIC_BY_ID.get(offer.tonic):null
const extras=[offer.gold?`+${offer.gold} GOLD`:"",
charm?`CHARM: ${charmMark(charm,19)} ${charm.name}`:"",
tonic?`TONIC: ${tonicMark(tonic,19)} ${tonic.name}`:""]
.filter(Boolean).join(" · ")
return[`<div class=theatre>${nightBackdrop(bk.room)}`,
"<div class=choice-heading><div class=big-title>ADD 1 OF 3 TO YOUR DECK</div>",
`<div class=choice-sub>ROOM ${bk.room} of 48 · RUN ${bk.runNumber} · `+
`SEED ${bk.seedCode} · ECLIPSE ${bk.eclipse}${extras?` · ${extras}`:""}</div></div>`,
`${deckPanelView(bk)}<div class=choice-row>${cells}</div>`,
`<div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;z-index:12">`,
`<button type=button class=skip-button data-action=reward-skip><kbd>S</kbd> SKIP · +15 GOLD</button></div>`,
catalogueFooterView()+"</div>"].join("\n")}
