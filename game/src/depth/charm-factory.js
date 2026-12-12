const HOOK_TEXT={
maxHp:v=>`+${v} max HP`,
startWard:v=>`Start each fight with ${v} WARD`,
startEnergy:v=>`+${v} energy on turn 1`,
drawPlus:v=>`Draw +${v} each turn`,
goldBonus:v=>`+${v} gold after fights`,
healAfter:v=>`Heal ${v} after fights`,
wanePlus:v=>`WANE cards +${v}`,
hitPlus:v=>`First hit each turn +${v}`,
delayFirst:v=>`First enemy strike delayed ${v}`,
tonicSlot:v=>`+${v} tonic slot`,
discount:v=>`Shop prices -${v}%`,
wardKeep:v=>`Keep ${v} WARD between turns`}
export function buildCharms(house,rows){
return rows.flatMap(([name,hook,value],i)=>[0,1].map(eclipse=>{
const worth=eclipse?value+Math.max(1,Math.round(value/2)):value
return{id:`${house.toLowerCase()}-charm-${i}${eclipse?"-eclipse":""}`,
name:eclipse?`ECLIPSE ${name}`:name,house,hook,value:worth,
text:HOOK_TEXT[hook](worth),...(eclipse?{eclipse:true}:{})}}))}
