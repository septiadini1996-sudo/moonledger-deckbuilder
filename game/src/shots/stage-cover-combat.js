import { newRun } from "../engine/run-state.js";
import { ENEMY_BY_ID } from "../depth/catalogue-of-72-enemies.js";
export function stageCoverCombat() {
  const run = newRun({seed:"MOONLEDGER-COVER"});
  Object.assign(run,{floor:2,col:9,row:1,room:26,hp:72,maxHp:80,gold:480});
  run.deck = ["ember-2","ember-4","warden-0-moonlit","wane-3","ledger-11","thorn-10",
    "warden-0","warden-1","ember-1","ember-1","wane-0","tempo-0","tide-0","thorn-0",
    "moon-0","moon-1","warden-3","wane-1","tempo-1","tide-1","ember-3","ledger-1","thorn-1","moon-2"];
  run.charms = ["ward","wane","tempo","gold","tide","ember","thorn","moon"].map((h) => `${h}-charm-0`);
  run.tonics = ["tonic-first-0","tonic-first-3","tonic-second-1"];
  const foe = (id,hp,maxHp,wane,patternIdx,intent,prevHp=maxHp) => ({...ENEMY_BY_ID.get(id),
    hp,maxHp,prevHp,ward:0,wane,buff:0,patternIdx,dead:false,intent:{...intent,resolved:false}});
  run.combat = {node:{type:"fight",col:9,row:1},
    enemies:[foe("wolf-0",33,35,2,1,{kind:"strike",amount:7,phase:4}),
      foe("owl-0",20,20,0,2,{kind:"strike",amount:6,phase:3}),
      foe("fox-0",9,22,2,1,{kind:"steal",amount:6,phase:6},15)],
    drawPile:run.deck.slice(6,18),
    hand:["ember-4","warden-0-moonlit","wane-3","ledger-11","thorn-10"],
    discard:run.deck.slice(18,24),exhaust:[],energy:2,maxEnergy:3,phase:1,turn:3,
    ward:7,strength:0,riposte:0,energyNext:0,firstHitUsed:true,over:false,log:[],
    floaters:[{target:0,text:"-2",kind:"wane"},{target:2,text:"-6",kind:"hit"},
      {target:"hero",text:"+3 WARD",kind:"ward"}],
    playing:{cardId:"ember-2",targetIndex:2}};
  run.screen = "combat";
  return run;
}
