import{charmValue}from"./charm-hooks.js";
import{damageEnemy,livingEnemies}from"./damage-and-death.js";
import{drawCards}from"./draw-cards.js";
import{heal,gainGold}from"./run-state.js";
export function applyEffects(run,fx,target,combo=0){
const combat=run.combat;
const bonus=combat.strength+combo+(combat.firstHitUsed?0:charmValue(run,"hitPlus"));
if(fx.hit&&target){damageEnemy(run,target,fx.hit+bonus,"hit");combat.firstHitUsed=true}
if(fx.hitAll){
for(const e of livingEnemies(run))damageEnemy(run,e,fx.hitAll+bonus,"hit");
combat.firstHitUsed=true}
if(fx.ward)combat.ward+=fx.ward+combo;
if(fx.riposte)combat.riposte+=fx.riposte;
if(fx.wane&&target)target.wane+=fx.wane+combo+charmValue(run,"wanePlus");
if(fx.waneAll)for(const e of livingEnemies(run))e.wane+=fx.waneAll+combo+charmValue(run,"wanePlus");
if(fx.delay&&target)target.intent.phase+=fx.delay;
if(fx.delayAll)for(const e of livingEnemies(run))e.intent.phase+=fx.delayAll;
if(fx.draw)drawCards(run,fx.draw);
if(fx.energy)combat.energy+=fx.energy;
if(fx.energyNext)combat.energyNext+=fx.energyNext;
if(fx.heal)heal(run,fx.heal);
if(fx.gold)gainGold(run,fx.gold);
if(fx.strength)combat.strength+=fx.strength}
