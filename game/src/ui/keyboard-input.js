import{app}from"./app-state.js"
import{handleAction}from"./handle-action.js"
import{KEEPERS}from"../depth/keepers-three-of-them.js"
import{reachableNodes}from"../engine/reachable-nodes.js"
export function bindKeyboard(stage){
const go=(action,data={})=>handleAction(action,data,stage)
addEventListener("keydown",({key})=>{
const slot=/^[1-9]$/.test(key)?key-1:-1,run=app.run
if(!run){
if(KEEPERS[slot])go("keeper",{id:KEEPERS[slot].id})
else if(key==="Enter")go("start")}
else if(run.over){
if(key.toLowerCase()==="n")go("menu")}
else if(run.screen==="combat"){
if(slot>=0)go("play",{index:String(slot)})
else if(key.toLowerCase()==="e")go("end-turn")
else if(key.startsWith("Arrow")){
app.ui.target=Math.max(0,Math.min(run.combat.enemies.length-1,
app.ui.target+(key==="ArrowRight"?1:-1)))
go("target",{index:String(app.ui.target)})}}
else if(run.screen==="reward"){
if(slot>=0&&slot<3)go("reward-card",{index:String(slot)})
else if(key.toLowerCase()==="s")go("reward-skip")}
else if(run.screen==="map"){
const node=reachableNodes(run)[slot]
if(node)go("room",{col:String(node.col),row:String(node.row)})}})}
