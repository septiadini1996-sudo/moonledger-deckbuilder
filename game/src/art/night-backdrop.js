export function nightBackdrop(seed=7){
let state=seed*137%997,stars="",arches="",lamps=""
for(let i=0;i<60;i++){state=state*48271%2147483647
stars+=`<circle cx=${state%1024} cy=${(state>>4)%300} r=${1+(state%3)*.7} opacity=${.3+state%60/110}/>`}
for(let i=0;i<5;i++){const a=66+i*196
arches+=`<path d="M${a} 356V150Q${a+62} 62 ${a+124} 150V356Z" fill=url(#gl) stroke=#c9a24d stroke-width=3/>
<path d="M${a+12} 356V156Q${a+62} 80 ${a+112} 156V356Z" fill=#082633 opacity=.72/>
<path d="M${a+62} 92V356M${a+12} 238H${a+112}M${a+12} 306H${a+112}" stroke=#c9a24d stroke-width=2 opacity=.55/>
<rect x=${a+138} y=96 width=26 height=260 fill=url(#pl) stroke=#06222b stroke-width=3/>
<path d="M${a+132} 86h38v16h-38zM${a+132} 340h38v16h-38z" fill=#14586e/>`}
for(const lx of[217,413,609,805])lamps+=`<ellipse cx=${lx} cy=150 rx=74 ry=104 fill=url(#lg)/>
<path d="M${lx-9} 104h18l-3 26H${lx-6}Z" fill=#f7d98a stroke=#6e4c12 stroke-width=2/><circle cx=${lx} cy=117 r=5 fill=#fff3cf/>`
let seams="";for(let i=-6;i<=6;i++)seams+=`M${512+i*42} 358L${512+i*128} 640 `
const stop=(o,c,p=1)=>`<stop offset=${o}% stop-color=${c} stop-opacity=${p}/>`
const radial=(id,c,p)=>`<radialGradient id=${id}>${stop(0,c,p)}${stop(100,c,0)}</radialGradient>`
const vertical=(id,a,b)=>`<linearGradient id=${id} x1=0 y1=0 x2=0 y2=1>${stop(0,a)}${stop(100,b)}</linearGradient>`
return `<svg class=backdrop viewBox="0 0 1024 640"><defs>
${radial("mg","#f6ead2",.6)}${radial("lg","#f7d98a",.5)}${vertical("fw","#4a2f16","#1c1109")}${vertical("gl","#155e73","#0b3242")}
<linearGradient id=pl x1=0 y1=0 x2=1 y2=0>${stop(0,"#082a36")}${stop(45,"#176077")}${stop(100,"#06222b")}</linearGradient>
<radialGradient id=vg cx=50% cy=42% r=78%>${stop(58,"#020c11",0)}${stop(100,"#020c11",.62)}</radialGradient>
<clipPath id=win><path d="M666 356V156Q716 80 766 156V356Z"/></clipPath></defs>
<g fill=#f6ead2>${stars}</g>${arches}
<g opacity=.34 stroke=#c9a24d fill=none><circle cx=512 cy=128 r=152 stroke-width=10 stroke-dasharray="26 18"/><circle cx=512 cy=128 r=118 stroke-width=4/><path d="M512-24V280M360 128H664M404 20L620 236M620 20L404 236" stroke-width=7/><circle cx=512 cy=128 r=30 fill=#0b3242/></g>
<g clip-path=url(#win)><circle cx=716 cy=146 r=80 fill=url(#mg)/><circle cx=716 cy=146 r=33 fill=#f6ead2/><circle cx=704 cy=136 r=7 fill=#e0cda2/><circle cx=728 cy=158 r=5 fill=#e0cda2/></g>
<path d="M716 92V356M666 238H766M666 306H766" stroke=#c9a24d stroke-width=2 opacity=.55/>
<path d="M0 330h1024v12H0zM0 346h1024v12H0z" fill=#0a2e3b/><rect y=346 width=1024 height=3 fill=#c9a24d opacity=.6/>
<rect y=358 width=1024 height=282 fill=url(#fw)/><ellipse cx=512 cy=520 rx=470 ry=110 fill=#e8b64c opacity=.09/>
<path d="M330 640L442 368h140l112 272Z" fill=#5d2430 opacity=.72/>
<path d="${seams}M0 392H1024M0 430H1024M0 478H1024M0 540H1024M0 600H1024" stroke=#120a05 stroke-width=3 opacity=.6/>
${lamps}
<rect width=1024 height=640 fill=url(#vg)/></svg>`}
