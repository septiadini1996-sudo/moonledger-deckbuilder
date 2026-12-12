import{stockShop}from"./shop-stock.js";
import{rollRewardCards}from"./reward-choices.js";
import{startCombat}from"./combat-start.js";
import{ALL_CHARMS}from"../depth/catalogue-of-96-charms.js";
import{ALL_EVENTS}from"../depth/catalogue-of-48-events.js";
import{currentRoomNumber,gainGold}from"./run-state.js";
export function enterRoom(run,node){
run.col=node.col;run.row=node.row;
node.visited=true;node.chosen=true;
run.room=currentRoomNumber(run);
run.stats.roomsWalked=run.room;
run.path.push(node.type);
if(["fight","elite","boss"].includes(node.type))startCombat(run,node);
else if(node.type==="shop"){run.shop=stockShop(run);run.screen="shop"}
else if(node.type==="event"){const pool=ALL_EVENTS.filter(e=>run.eclipse>0||!e.eclipse);
run.event=run.rng.pick(pool);run.screen="event"}
else if(node.type==="hearth")run.screen="hearth";
else if(node.type==="chest"){
const fresh=ALL_CHARMS.filter(c=>(run.eclipse>0||!c.eclipse)&&!run.charms.includes(c.id));
run.reward={gold:0,cards:rollRewardCards(run),tonic:null,chest:true,
charm:fresh.length?run.rng.pick(fresh).id:null};
gainGold(run,35);run.screen="reward"}
return run.screen}
