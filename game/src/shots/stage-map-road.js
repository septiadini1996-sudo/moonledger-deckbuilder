import{newRun}from"../engine/run-state.js"
import{stageCoverCombat}from"./stage-cover-combat.js"
export function stageMapRoad(){
const run=newRun({seed:"LEDGER20"}),staged=stageCoverCombat()
Object.assign(run,{floor:2,col:8,row:0,room:25,hp:72,maxHp:80,
gold:480,screen:"map",deck:staged.deck.slice(),
charms:staged.charms.slice(),tonics:staged.tonics.slice()})
run.path=("fight fight event fight chest fight elite shop fight "+
"event fight hearth fight elite hearth boss fight event fight "+
"chest fight elite shop fight fight").split(" ")
run.bossesBeaten=[run.map[0].boss.id]
for(let floor=0;floor<2;floor++)
for(let col=0;col<=(floor?8:15);col++){
const column=run.map[floor].columns[col]
const node=column.find(n=>n.row===1)||column[0]
node.chosen=node.visited=true
node.type=run.path[floor*16+col]||node.type}
return run}
