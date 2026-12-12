const RANKS=["","PALE ","OLD ","MOONLIT ","ELDER ","ANCIENT "]
export function buildSpecies(species,role,art,hue,baseHp,baseDmg,pattern){
return RANKS.flatMap((prefix,rank)=>[0,1].map(phase=>({
id:`${species.toLowerCase()}-${rank}${phase?"-eclipse":""}`,
name:`${phase?"ECLIPSE ":""}${prefix}${species}`,
species,role,art,hue,rank,phaseShift:phase,
hp:Math.round(baseHp*(1+rank*0.45)*(phase?1.35:1)),
dmg:baseDmg+rank*2+phase*3,
pattern:phase?[...pattern.slice(1),pattern[0]]:pattern,
floor:rank<2?1:rank<4?2:3,gold:12+rank*7+phase*9,
...(phase?{eclipse:true}:{})})))}
