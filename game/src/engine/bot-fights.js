import{useTonic}from"./use-a-tonic.js";
import{livingEnemies}from"./damage-and-death.js";
import{projectTurn}from"./plan-banner.js";
import{endTurn}from"./end-the-turn.js";
import{canPlay,playCard}from"./play-a-card.js";
import{cardById}from"../depth/catalogue-of-240-cards.js";
function valueOf(run,card){
const fx=card.effects,at=(key)=>fx[key]||0;
let total=at("hit")+at("hitAll")*2+at("wane")*3+at("waneAll")*5
+at("delay")*6+at("delayAll")*9+at("draw")*3+at("energy")*4
+at("strength")*6+at("heal")*.6+at("gold")*.1;
const incoming=projectTurn(run).take;
total+=incoming>0?Math.min(at("ward"),incoming)*1.4:at("ward")*.3;
return total-card.cost*1.5}
function pickTarget(run){
const foes=livingEnemies(run);let chosen=0;
foes.forEach((foe,i)=>{
const thief=foe.intent.kind==="steal";
const heldThief=foes[chosen].intent.kind==="steal";
if(thief||(foe.hp<foes[chosen].hp&&!heldThief))chosen=i});
return chosen}
export function botFight(run){
for(let step=0;step<300&&!run.combat.over;step++){
if(run.hp<run.maxHp*.35&&run.tonics.length)useTonic(run,0);
let best=-1,bestValue=.5;
run.combat.hand.forEach((id,i)=>{
const card=cardById(id);
if(!canPlay(run,card))return;
const value=valueOf(run,card);
if(value>bestValue){bestValue=value;best=i}});
if(best===-1){endTurn(run);continue}
playCard(run,best,pickTarget(run))}}
