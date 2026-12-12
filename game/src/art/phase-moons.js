const TONES={gold:["#d96b3f","#f2a541","#fff6dd"],
ward:["#2e7d6b","#7fc98a","#f6ead2"],
wane:["#623d78","#a678c9","#f3e8ff"]}
function star(cx,cy,r,waist){
const pts=[]
for(let i=0;i<24;i++){
const a=Math.PI*i/12-Math.PI/2,reach=i%2?r*waist:r
pts.push(`${(cx+Math.cos(a)*reach).toFixed(1)},${(cy+Math.sin(a)*reach).toFixed(1)}`)}
return pts.join(" ")}
export function eclipseBurst(cx,cy,r,tone="gold"){
const[outer,inner,core]=TONES[tone]||TONES.gold
return`<polygon points="${star(cx,cy,r,.52)}" fill="${outer}" opacity=".92"/>`+
`<polygon points="${star(cx,cy,r*.7,.58)}" fill="${inner}"/>`+
`<circle cx="${cx}" cy="${cy}" r="${(r*.34).toFixed(1)}" fill="${core}"/>`}
export function burstBadge(size=120,tone="gold"){
return`<svg class=burst-badge width=${size} height=${size} `+
`viewBox="-60 -60 120 120" aria-hidden=true>${eclipseBurst(0,0,50,tone)}</svg>`}
