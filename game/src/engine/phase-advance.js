import{resolveIntent}from"./resolve-intent.js";
import{checkCombatOver,damageEnemy,livingEnemies}from"./damage-and-death.js";
export function advancePhase(run){
const fight=run.combat;
if(fight.phase>=6)return;
fight.phase++;run.stats.phasesTurned++;
for(const foe of livingEnemies(run))
if(foe.wane>0)damageEnemy(run,foe,foe.wane,"wane");
if(checkCombatOver(run))return;
for(const foe of livingEnemies(run)){
if(foe.intent.resolved||foe.intent.phase!==fight.phase)continue;
resolveIntent(run,foe);
if(checkCombatOver(run))return}}
// ECLIPSE TURN: past phase 6, wane bursts double, ward strikes.
export function triggerEclipse(run){
const fight=run.combat;let total=0;
for(const foe of livingEnemies(run)){
if(foe.wane<=0)continue;
total+=damageEnemy(run,foe,foe.wane*2,"eclipse");foe.wane=0}
const weakest=livingEnemies(run).sort((a,b)=>a.hp-b.hp)[0];
if(weakest&&fight.ward>0){
total+=damageEnemy(run,weakest,fight.ward,"eclipse");fight.ward=0}
if(total>0){
run.stats.eclipses++;run.stats.eclipseDamage+=total;
fight.floaters.push({target:"hero",text:"ECLIPSE",kind:"eclipse"})}
return total}
export function finishTurnPhases(run){
while(run.combat.phase<6&&!run.combat.over)advancePhase(run);
for(const foe of livingEnemies(run)){
if(foe.intent.resolved||foe.intent.phase<=6)continue;
foe.intent.resolved=true;run.stats.pushedPast++}}
