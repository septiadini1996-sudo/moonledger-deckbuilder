import{gainGold,heal}from"./run-state.js";
import{drawCards}from"./draw-cards.js";
import{damageEnemy,livingEnemies}from"./damage-and-death.js";
import{charmValue}from"./charm-hooks.js";
export function applyEffects(run,fx,target,combo=0){
const fight=run.combat;
const bonus=fight.strength+combo+(fight.firstHitUsed?0:charmValue(run,"hitPlus"));
const waneBonus=combo+charmValue(run,"wanePlus");
const foes=livingEnemies(run);
if(fx.hit&&target)damageEnemy(run,target,fx.hit+bonus,"hit");
if(fx.hitAll)for(const foe of foes)damageEnemy(run,foe,fx.hitAll+bonus,"hit");
if((fx.hit&&target)||fx.hitAll)fight.firstHitUsed=true;
if(fx.ward)fight.ward+=fx.ward+combo;
if(fx.riposte)fight.riposte+=fx.riposte;
if(fx.wane&&target)target.wane+=fx.wane+waneBonus;
if(fx.waneAll)for(const foe of foes)foe.wane+=fx.waneAll+waneBonus;
if(fx.delay&&target)target.intent.phase+=fx.delay;
if(fx.delayAll)for(const foe of foes)foe.intent.phase+=fx.delayAll;
if(fx.draw)drawCards(run,fx.draw);
if(fx.energy)fight.energy+=fx.energy;
if(fx.energyNext)fight.energyNext+=fx.energyNext;
if(fx.heal)heal(run,fx.heal);
if(fx.gold)gainGold(run,fx.gold);
if(fx.strength)fight.strength+=fx.strength}
