import{cardById}from"../depth/catalogue-of-240-cards.js";
import{canPlay,comboBonusFor}from"../engine/play-a-card.js";
import{projectTurn}from"../engine/plan-banner.js";
import{cardView}from"./card-view.js";
export function combatBottomBar(run,selected){
const combat=run.combat,take=projectTurn(run).take;
const hand=combat.hand.map((id,i)=>{
const card=cardById(id);
const combo=comboBonusFor(combat.hand.filter((_,k)=>k!==i),card);
const note=combo>0?`COMBO +${combo}`
:take>0&&card.effects.ward?`NOW · WARD ${card.effects.ward}`
:card.quick?"NOW · QUICK":"";
const view=cardView(card,{playable:canPlay(run,card),index:i,note});
return selected===i?view.replace('class="card',
'class="card dealt" style="outline:4px solid var(--gold);transform:translateY(-16px)'):view}).join("");
const pays=combat.hand.filter(id=>cardById(id).cost<=combat.energy).length;
const reshuffle=Math.max(1,Math.ceil(combat.drawPile.length/5));
return `<div class=combat-bottom><div class=energy-orb>
<div class=energy-ball>${combat.energy}/${combat.maxEnergy}</div>
<div class=energy-label>ENERGY · PAYS FOR ${pays} MORE</div>
<div class=pile-line>DECK ${run.deck.length} · DRAW ${combat.drawPile.length}<br>RESHUFFLE IN ${reshuffle} TURNS</div></div>
<div class="pile-stack draw">DRAW<b>${combat.drawPile.length}</b></div>
<div class=hand-row>${hand}</div>
<div><div class="pile-stack discard">DISCARD<b>${combat.discard.length}</b></div>
<button type=button class=end-turn data-action=end-turn>END TURN<small>you take ${take}</small></button>
</div></div>`}
