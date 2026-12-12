import{livingEnemies}from"../engine/damage-and-death.js"
import{mark}from"../art/room-icons.js"
const SHADES=[78,58,38,18,0,0]
const WORDS={strike:"HIT",steal:mark("hand",14),
ward:mark("shield",14),buff:mark("moon",14)+" +"}
export function phaseTrackView(bk){
const fight=bk.combat
const cells=[1,2,3,4,5,6].map(phase=>{
const tags=livingEnemies(bk)
.filter(foe=>!foe.intent.resolved&&foe.intent.phase===phase)
.map(foe=>{
const word=WORDS[foe.intent.kind]
const label=word?`${word} ${foe.intent.amount}`:"WAIT"
return`<span class="strike-tag ${foe.intent.kind}">${foe.name} ${label}</span>`})
.join(" ")
const mood=phase<fight.phase?"phase-moon past"
:phase===fight.phase+1?"phase-moon next":"phase-moon"
const label=phase===fight.phase+1?"NEXT"
:phase===fight.phase?"NOW":phase===6?"ECLIPSE":""
const shade=SHADES[phase-1]
return[`<div class="${mood}${phase===6?" eclipse":""}" style="left:${(phase-.5)/6*100}%">`,
`<div class=next-tag>${label}</div>`,
`<div class=moon-disc><div class=moon-shadow style="left:-${shade}%;`+
`right:${shade?100-shade:100}%"></div>`,
`<div class=phase-num>${phase}</div></div><div>${tags}</div></div>`].join("\n")
}).join("")
return`<div class=phase-track aria-label="Phase ${fight.phase} of 6">`+
`<div class=phase-rail></div>${cells}</div>`}
