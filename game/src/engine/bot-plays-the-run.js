import{heal,newRun}from"./run-state.js"
import{reachableNodes}from"./reachable-nodes.js"
import{enterRoom}from"./enter-a-room.js"
import{leaveRoom}from"./leave-a-room.js"
import{combatVictory}from"./combat-victory.js"
import{applyEventChoice}from"./event-choices.js"
import{upgradeRandomCard}from"./upgrade-a-card.js"
import{botFight}from"./bot-fights.js"
import{botShop,takeReward}from"./bot-shops-and-rewards.js"
export function botRun(seed="MOON",keeperId="night-keeper",eclipse=0){
const bk=newRun({seed,keeperId,eclipse})
for(let steps=0;!bk.over&&steps<200;steps++){
const roads=reachableNodes(bk)
if(!roads.length)break
const bleeding=bk.hp<bk.maxHp*.55
const worth=node=>({boss:9,chest:1,shop:3,event:4,
hearth:bleeding?0:5,elite:bleeding?6:2}[node.type]??5)
enterRoom(bk,roads.slice().sort((a,b)=>worth(a)-worth(b))[0])
if(bk.screen==="combat"){botFight(bk)
if(!bk.over){combatVictory(bk);takeReward(bk)}}
else if(bk.screen==="reward")takeReward(bk)
else if(bk.screen==="shop")botShop(bk)
else if(bk.screen==="event")applyEventChoice(bk,bk.hp<bk.maxHp*.5?1:0)
else if(bk.screen==="hearth")bk.hp<bk.maxHp*.75
?heal(bk,Math.round(bk.maxHp*.35)):upgradeRandomCard(bk)
if(bk.over)break
leaveRoom(bk)}
return bk}
