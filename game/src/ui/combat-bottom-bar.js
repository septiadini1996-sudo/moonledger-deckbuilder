import{cardById}from"../depth/catalogue-of-240-cards.js"
import{canPlay,comboBonusFor}from"../engine/play-a-card.js"
import{projectTurn}from"../engine/plan-banner.js"
import{cardView}from"./card-view.js"
export function combatBottomBar(bk,selected){
const fight=bk.combat,take=projectTurn(bk).take
const hand=fight.hand.map((id,index)=>{
const card=cardById(id)
const combo=comboBonusFor(fight.hand.filter((_,slot)=>slot!==index),card)
let note=""
if(combo>0)note=`COMBO +${combo}`
else if(take>0&&card.effects.ward)note=`NOW · WARD ${card.effects.ward}`
else if(card.quick)note="NOW · QUICK"
const view=cardView(card,{playable:canPlay(bk,card),index,note})
return selected===index
?view.replace('class="card','class="card dealt" '+
'style="outline:4px solid var(--gold);transform:translateY(-16px)'):view}).join("")
const pays=fight.hand.filter(id=>cardById(id).cost<=fight.energy).length
const reshuffle=Math.max(1,Math.ceil(fight.drawPile.length/5))
return[`<div class=combat-bottom><div class=energy-orb>`,
`<div class=energy-ball>${fight.energy}/${fight.maxEnergy}</div>`,
`<div class=energy-label>ENERGY · PAYS FOR ${pays} MORE</div>`,
`<div class=pile-line>DECK ${bk.deck.length} · DRAW ${fight.drawPile.length}<br>`+
`RESHUFFLE IN ${reshuffle} TURNS</div></div>`,
`<div class="pile-stack draw">DRAW<b>${fight.drawPile.length}</b></div>`,
`<div class=hand-row>${hand}</div>`,
`<div><div class="pile-stack discard">DISCARD<b>${fight.discard.length}</b></div>`,
`<button type=button class=end-turn data-action=end-turn><kbd>E</kbd> END TURN`+
`<small>you take ${take}</small></button>`,
"</div></div>"].join("\n")}
