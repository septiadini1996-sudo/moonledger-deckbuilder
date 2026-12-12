import{damageEnemy,livingEnemies,checkCombatOver}from"./damage-and-death.js";
import{resolveIntent}from"./resolve-intent.js";
export function advancePhase(run){
const combat=run.combat;
if(combat.phase>=6)return;
combat.phase+=1;run.stats.phasesTurned+=1;
for(const enemy of livingEnemies(run))
if(enemy.wane>0)damageEnemy(run,enemy,enemy.wane,"wane");
if(checkCombatOver(run))return;
for(const enemy of livingEnemies(run))
if(!enemy.intent.resolved&&enemy.intent.phase===combat.phase){
resolveIntent(run,enemy);if(checkCombatOver(run))return}}
// ECLIPSE TURN: phase wraps past 6 to 1, the moon goes black. Every
// WANE bursts at once for wane x 2; leftover WARD strikes the weakest.
export function triggerEclipse(run){
const combat=run.combat;let dealt=0;
for(const enemy of livingEnemies(run))if(enemy.wane>0){
dealt+=damageEnemy(run,enemy,enemy.wane*2,"eclipse");enemy.wane=0}
const weakest=livingEnemies(run).sort((a,b)=>a.hp-b.hp)[0];
if(weakest&&combat.ward>0){
dealt+=damageEnemy(run,weakest,combat.ward,"eclipse");combat.ward=0}
if(dealt>0){run.stats.eclipses+=1;run.stats.eclipseDamage+=dealt;
combat.floaters.push({target:"hero",text:"ECLIPSE",kind:"eclipse"})}
return dealt}
export function finishTurnPhases(run){
while(run.combat.phase<6&&!run.combat.over)advancePhase(run);
for(const enemy of livingEnemies(run))
if(!enemy.intent.resolved&&enemy.intent.phase>6){
enemy.intent.resolved=true;run.stats.pushedPast+=1}}
