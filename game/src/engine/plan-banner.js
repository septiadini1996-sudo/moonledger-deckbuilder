import{livingEnemies}from"./damage-and-death.js";
// Project the turn: WANE ticks, intents land, WARD absorbs, then
// the ECLIPSE wraps past phase 6 and bursts what is left.
export function projectTurn(run){
const combat=run.combat,notes=[];
const sim=livingEnemies(run).map(e=>({name:e.name,hp:e.hp,wane:e.wane,intent:{...e.intent}}));
let ward=combat.ward,take=0;
for(let phase=combat.phase+1;phase<=6;phase++){
for(const e of sim)if(e.hp>0&&e.wane>0)e.hp-=e.wane;
for(const e of sim){
const it=e.intent;
if(it.resolved||it.phase!==phase)continue;
if(e.hp<=0){if(it.kind==="steal")notes.push(`${e.name} theft foiled`)}
else if(it.kind==="strike"){
const blocked=Math.min(ward,it.amount);
ward-=blocked;take+=it.amount-blocked;
notes.push(blocked>=it.amount
?`${e.name} ${it.amount}@${phase} held WARD ${combat.ward}`
:`${e.name} hits ${it.amount}@${phase}`);
}else if(it.kind==="steal")notes.push(`${e.name} steals ${it.amount}@${phase}`)}}
for(const e of sim)if(!e.intent.resolved&&e.intent.phase>6&&e.hp>0)
notes.push(`${e.name} is pushed past PHASE 6`);
const burst=sim.filter(e=>e.hp>0&&e.wane>0)
.reduce((sum,e)=>sum+e.wane*2,0);
return{take,notes,eclipse:{in:6-combat.phase,burst,ward}}}
export function planBannerText(run){
const{notes,eclipse}=projectTurn(run);
const plan=notes.length?`PLAN: ${notes.slice(0,3).join(" · ")}`
:"PLAN: the moon is quiet · strike freely";
if(eclipse.burst+eclipse.ward<=0)return plan;
const wardStrike=eclipse.ward>0?` · WARD ${eclipse.ward} STRIKES`:"";
return `${plan}\nECLIPSE IN ${eclipse.in} PHASES: WANE BURSTS ${eclipse.burst}${wardStrike}`}
export function incomingTotal(run){
return livingEnemies(run).filter(e=>!e.intent.resolved&&e.intent.kind==="strike"&&e.intent.phase<=6)
.reduce((sum,e)=>sum+e.intent.amount,0)}
