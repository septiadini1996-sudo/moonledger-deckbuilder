export function livingEnemies(run){
return run.combat.enemies.filter(foe=>!foe.dead)}
function soak(ward,amount){
const absorbed=Math.min(ward,amount);
return[ward-absorbed,amount-absorbed]}
export function damageEnemy(run,foe,amount,source="hit"){
if(foe.dead||amount<=0)return 0;
let through=amount;
if(source==="hit"&&foe.ward>0)[foe.ward,through]=soak(foe.ward,through);
foe.prevHp=foe.hp;foe.hp-=through;
run.stats.damageDealt+=through;
if(source==="wane")run.stats.waneDamage+=through;
const slot=run.combat.enemies.indexOf(foe);
run.combat.floaters.push({target:slot,text:`-${amount}`,kind:source});
if(foe.hp<=0&&!foe.dead){
foe.dead=true;foe.hp=0;run.stats.felled++;
if(foe.intent.kind==="steal"&&!foe.intent.resolved)run.stats.theftsFoiled++}
return through}
export function damageHero(run,amount,attacker=null){
const fight=run.combat;let through=amount;
if(fight.ward>0){
[fight.ward,through]=soak(fight.ward,through);
if(fight.riposte>0&&attacker&&!attacker.dead)
damageEnemy(run,attacker,fight.riposte,"hit")}
run.hp-=through;run.stats.hpTaken+=through;
fight.floaters.push({target:"hero",text:`-${amount}`,kind:"hero"});
return through}
export function checkCombatOver(run){
if(run.hp<=0){
run.hp=0;run.over=true;run.won=false;
run.combat.over=true;run.screen="lost";return true}
if(livingEnemies(run).length===0){run.combat.over=true;return true}
return false}
