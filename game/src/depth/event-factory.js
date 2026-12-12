function scaled(effect){
const out={}
for(const[key,value]of Object.entries(effect))
out[key]=typeof value==="number"&&value!==0
?value+Math.sign(value)*Math.max(1,Math.round(Math.abs(value)/2)):value
return out}
export function buildEvents(kind,rows){
return rows.flatMap(([title,text,a,b],i)=>[0,1].map(eclipse=>({
id:`${kind.toLowerCase()}-event-${i}${eclipse?"-eclipse":""}`,
kind,title:eclipse?`ECLIPSE: ${title}`:title,text,
choices:[{label:a[0],effect:eclipse?scaled(a[1]):a[1]},
{label:b[0],effect:eclipse?scaled(b[1]):b[1]}],
...(eclipse?{eclipse:true}:{})})))}
