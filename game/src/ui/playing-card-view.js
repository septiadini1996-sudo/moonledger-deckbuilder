import{cardById}from"../depth/catalogue-of-240-cards.js";
import{cardView}from"./card-view.js";
export function playingCardView(run){
const playing=run.combat.playing;
if(!playing)return"";
const card=cardById(playing.cardId);
const target=run.combat.enemies[playing.targetIndex];
const n=run.combat.enemies.length;
const x=(n<2?690:n<3?572:492)+playing.targetIndex*(n===2?192:162)+75;
const hits=card.effects.hit&&target
?`<div class=hits-tag>HITS THE ${target.name} FOR ${card.effects.hit}</div>`:"";
return `<div class=playing-card style="left:338px;top:204px">${hits}${cardView(card)}</div>
<svg class=target-arc viewBox="0 0 1024 640"><path d="M478 292Q${(478+x)/2} 96 ${x} 236" fill=none stroke=#f7d98a stroke-width=4 stroke-linecap=round stroke-dasharray=".1 12"/><circle cx=${x} cy=236 r=7 fill=none stroke=#f7d98a stroke-width=3/><text x=${x} y=220 text-anchor=middle font-size=13 font-weight=bold fill=#f7d98a stroke=#03141c stroke-width=3 paint-order=stroke>TARGET</text></svg>`}
