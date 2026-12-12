import{KIND_TEXT,KIND_EFFECTS}from"./card-kinds.js"
const RARITY=["common","uncommon","rare"]
export function buildFamily(family,plan,bases){
const cards=[],slug=family.toLowerCase()
for(const deep of[0,1])bases.forEach(([name,cost,amount,kind],i)=>{
const tier=i<8?0:i<13?1:2
const amt=amount+deep*(amount>=8?3:2)
const label=deep?`DEEP ${name}`:name
for(const up of[0,1])for(const eclipse of[0,1]){
const lit=amt+up*(amt>=6?3:2)
const value=lit+eclipse*(lit>=6?4:3)
cards.push({id:`${slug}-${i+deep*15}${up?"-moonlit":""}${eclipse?"-eclipse":""}`,
name:`${eclipse?"ECLIPSE ":""}${up?"MOONLIT ":""}${label}`,cost,family,
rarity:RARITY[Math.min(2,tier+deep+up+eclipse)],amount:value,
kind,plan,text:KIND_TEXT[kind](value),effects:KIND_EFFECTS[kind](value),
quick:kind==="quickHit"||kind==="energyBurn",
...(deep?{deep:true}:{}),...(up?{upgraded:true}:{}),
...(eclipse?{eclipse:true}:{})})}})
return cards}
