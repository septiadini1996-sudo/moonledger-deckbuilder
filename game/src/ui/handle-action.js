import{app,renderApp,startRun}from"./app-state.js"
import{cardById}from"../depth/catalogue-of-240-cards.js"
import{enterRoom}from"../engine/enter-a-room.js"
import{leaveRoom}from"../engine/leave-a-room.js"
import{canPlay,needsTarget,playCard}from"../engine/play-a-card.js"
import{endTurn}from"../engine/end-the-turn.js"
import{combatVictory}from"../engine/combat-victory.js"
import{applyEventChoice}from"../engine/event-choices.js"
import{upgradeRandomCard}from"../engine/upgrade-a-card.js"
import{tonicSlots}from"../engine/charm-hooks.js"
import{gainCharm}from"../engine/gain-a-charm.js"
import{useTonic}from"../engine/use-a-tonic.js"
import{gainGold,heal}from"../engine/run-state.js"
import*as snd from"../core/sound-of-the-moon.js"
function settle(){
const bk=app.run
if(bk.combat?.over&&!bk.over){combatVictory(bk);snd.soundCoin()}
if(bk.screen==="won")snd.soundWon()}
function playAt(index,target){
playCard(app.run,index,target);app.ui.selected=-1
snd.soundCardSnap();settle()}
export function handleAction(action,data,stage){
const bk=app.run,index=Number(data.index||0),ui=app.ui
switch(action){
case"keeper":ui.keeperId=data.id;break
case"eclipse-up":ui.eclipse=Math.min(19,ui.eclipse+1);break
case"eclipse-down":ui.eclipse=Math.max(0,ui.eclipse-1);break
case"start":startRun();break
case"menu":app.run=null;break
default:
if(!bk)return
if(action==="room"){
const node=bk.map[bk.floor-1].columns[Number(data.col)]
.find(entry=>entry.row===Number(data.row))
bk.message="";enterRoom(bk,node);ui.selected=-1;ui.target=0}
else if(action==="play"){
const card=cardById(bk.combat.hand[index])
if(!canPlay(bk,card))return
if(needsTarget(card)&&ui.selected!==index)ui.selected=index
else{playAt(index,ui.target);snd.soundPhaseTurn()}}
else if(action==="target"){
ui.target=index
if(ui.selected>=0)playAt(ui.selected,index)}
else if(action==="end-turn"){
endTurn(bk);ui.selected=-1;snd.soundPhaseTurn();settle()}
else if(action==="tonic"){useTonic(bk,index);settle()}
else if(action==="reward-card"||action==="reward-skip"){
if(bk.reward.charm)gainCharm(bk,bk.reward.charm)
if(bk.reward.tonic&&bk.tonics.length<tonicSlots(bk))
bk.tonics.push(bk.reward.tonic)
if(action==="reward-card")bk.deck.push(bk.reward.cards[index])
else gainGold(bk,15)
leaveRoom(bk)}
else if(action==="shop-card"){
const item=bk.shop.cards[index]
if(bk.gold>=item.price){
bk.gold-=item.price;bk.deck.push(item.id)
bk.shop.cards.splice(index,1);snd.soundCoin()}}
else if(action==="shop-charm"&&bk.gold>=bk.shop.charm.price){
bk.gold-=bk.shop.charm.price
gainCharm(bk,bk.shop.charm.id);bk.shop.charm=null}
else if(action==="shop-tonic"&&bk.gold>=bk.shop.tonic.price
&&bk.tonics.length<tonicSlots(bk)){
bk.gold-=bk.shop.tonic.price;bk.tonics.push(bk.shop.tonic.id)}
else if(action==="event-choice"){
bk.message=applyEventChoice(bk,index)
if(!bk.over)leaveRoom(bk)}
else if(action==="hearth-heal"){
heal(bk,Math.round(bk.maxHp*.35));leaveRoom(bk)}
else if(action==="hearth-upgrade"){
upgradeRandomCard(bk);leaveRoom(bk)}
else if(action==="leave")leaveRoom(bk)}
renderApp(stage)}
