import{burstBadge}from"../art/phase-moons.js";
const BURST_TONE={ward:"ward",heal:"ward",wane:"wane",eclipse:"wane"};
export function floatersView(run){
const n=run.combat.enemies.length;
const positions=n<2?[690]:n<3?[572,764]:[492,654,816];
return run.combat.floaters.slice(-6).map(floater=>{
const hero=floater.target==="hero";
const left=hero?66:(positions[floater.target]??492)+84;
const top=hero?240:260;
const tone=BURST_TONE[floater.kind]||"gold";
const size=floater.kind==="eclipse"?152:floater.kind==="ward"?100:128;
return `<div class="floater ${floater.kind}" style="left:${left}px;top:${top}px">`
+`<span class=burst-wrap>${burstBadge(size,tone)}</span>`
+`<span class=floater-text>${floater.text}</span></div>`}).join("")}
