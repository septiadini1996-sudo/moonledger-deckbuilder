import{FLOOR_ONE_BOSSES}from"./bosses-floor-one.js"
import{FLOOR_TWO_BOSSES}from"./bosses-floor-two.js"
import{FLOOR_THREE_BOSSES}from"./bosses-floor-three.js"
const PHASE_NAMES=[""," · PHASE I"," · PHASE II"," · PHASE III"," · PHASE IV"," · ECLIPSE"]
function bossForms(boss){
return PHASE_NAMES.map((suffix,phase)=>({...boss,
id:phase?`${boss.id}-phase-${phase}`:boss.id,
name:boss.name+suffix,phase,
hp:Math.round(boss.hp*(1+phase*0.18)),dmg:boss.dmg+phase*2,
pattern:boss.pattern.map((_,i)=>boss.pattern[(i+phase)%boss.pattern.length]),
...(phase?{eclipse:true}:{})}))}
export const BOSSES_BY_FLOOR=[FLOOR_ONE_BOSSES,FLOOR_TWO_BOSSES,FLOOR_THREE_BOSSES]
.map(floorBosses=>floorBosses.flatMap(bossForms))
export const ALL_BOSSES=BOSSES_BY_FLOOR.flat()
export function bossForFloor(floor,rng,eclipse=0){
const base=BOSSES_BY_FLOOR[floor-1].filter(boss=>boss.phase===0)
const picked=rng.pick(base)
if(!eclipse)return picked
const phase=Math.min(5,eclipse)
return BOSSES_BY_FLOOR[floor-1].find(boss=>boss.phase===phase&&boss.id.startsWith(picked.id))}
