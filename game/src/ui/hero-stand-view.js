import{figureFor}from"../art/figure-registry.js"
import{incomingTotal}from"../engine/plan-banner.js"
import{mark}from"../art/room-icons.js"
export function heroStandView(bk){
const fight=bk.combat
const share=Math.max(0,Math.round(bk.hp/bk.maxHp*100))
const incoming=incomingTotal(bk)
const strength=fight.strength?` · ${mark("swords",16)} +${fight.strength}`:""
const threat=incoming>0
?`<span class=intent-chip>${mark("swords",15)} ${incoming} INCOMING</span>`
:"THE MOON IS QUIET"
return["<div class=hero-stand>",
`<div class=figure>${figureFor(bk.keeper.art,null,{label:bk.keeper.name})}</div>`,
"</div>","<div class=hero-hud>",
`<div class=name-plate>${bk.keeper.name}</div>`,
`<div class=hp-bar><div class=hp-fill style="width:${share}%;`+
`background:linear-gradient(90deg,#2e7d6b,#4da88a)"></div>`,
`<div class=hp-text>${bk.hp}/${bk.maxHp}</div></div>`,
`<div class=ward-line>${mark("shield",17)} WARD ${fight.ward}${strength}</div>`,
`<div>${threat}</div>`,"</div>"].join("\n")}
