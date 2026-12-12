import{newRun}from"../engine/run-state.js"
import{stageCoverCombat}from"./stage-cover-combat.js"
export function stageRewardChoice(){
const cover=stageCoverCombat(),run=newRun({seed:"LEDGER20"})
Object.assign(run,{floor:2,col:8,row:0,room:25,hp:72,maxHp:80,
gold:456,screen:"reward",charms:cover.charms.slice(),
tonics:cover.tonics.slice(),bossesBeaten:cover.bossesBeaten.slice(),
deck:cover.deck.filter(id=>id!=="wane-3")})
run.reward={gold:24,charm:null,tonic:null,
cards:["wane-3","tempo-12","ember-9-moonlit"]}
return run}
