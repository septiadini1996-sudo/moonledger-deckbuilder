export function nightBackdrop(seed=7){
let stars="",x=seed*137%997,arches="",lamps="";
for(let i=0;i<60;i++){x=x*48271%2147483647;
stars+=`<circle cx=${x%1024} cy=${(x>>4)%300} r=${1+(x%3)*.7} opacity=${.3+x%60/110}/>`}
for(let i=0;i<5;i++){const a=66+i*196;
arches+=`<path d="M${a} 356V150Q${a+62} 62 ${a+124} 150V356Z" fill=url(#gl) stroke=#c9a24d stroke-width=3/>
<path d="M${a+12} 356V156Q${a+62} 80 ${a+112} 156V356Z" fill=#082633 opacity=.72/>
<path d="M${a+62} 92V356M${a+12} 238H${a+112}M${a+12} 306H${a+112}" stroke=#c9a24d stroke-width=2 opacity=.55/>
<path d="M${a-4} 120Q${a+22} 230 ${a+4} 316L${a-8} 356L${a-16} 150Z M${a+128} 120Q${a+102} 230 ${a+120} 316L${a+132} 356L${a+140} 150Z" fill=#4a1f2b opacity=.85/>
<rect x=${a+138} y=96 width=26 height=260 fill=url(#pl) stroke=#06222b stroke-width=3/>
<path d="M${a+132} 86h38v16h-38zM${a+132} 340h38v16h-38z" fill=#14586e/>`}
for(const lx of[217,413,609,805])lamps+=`<ellipse cx=${lx} cy=150 rx=74 ry=104 fill=url(#lg)/>
<path d="M${lx-9} 104h18l-3 26H${lx-6}Z" fill=#f7d98a stroke=#6e4c12 stroke-width=2/><circle cx=${lx} cy=117 r=5 fill=#fff3cf/>`;
let plants="";
for(const px of[120,904])plants+=`<path d="M${px-20} 376h40l-7-32h-26Z" fill=#5d3320 stroke=#2e1c0e stroke-width=3/>
<path d="M${px} 346Q${px-30} 316 ${px-40} 294M${px} 346Q${px+16} 310 ${px+30} 290" stroke=#1e5c46 stroke-width=7 fill=none/>`;
let seams="";for(let i=-6;i<=6;i++)seams+=`M${512+i*42} 358L${512+i*128} 640 `;
const st=(o,c,p=1)=>`<stop offset=${o}% stop-color=${c} stop-opacity=${p}/>`;
const rg=(id,c,p)=>`<radialGradient id=${id}>${st(0,c,p)}${st(100,c,0)}</radialGradient>`;
const lg=(id,a,b)=>`<linearGradient id=${id} x1=0 y1=0 x2=0 y2=1>${st(0,a)}${st(100,b)}</linearGradient>`;
return `<svg class=backdrop viewBox="0 0 1024 640"><defs>
${rg("mg","#f6ead2",.6)}${rg("lg","#f7d98a",.5)}${lg("fw","#4a2f16","#1c1109")}${lg("gl","#155e73","#0b3242")}
<linearGradient id=pl x1=0 y1=0 x2=1 y2=0>${st(0,"#082a36")}${st(45,"#176077")}${st(100,"#06222b")}</linearGradient>
<pattern id=wp width=46 height=46 patternUnits=userSpaceOnUse><path d="M23 6L34 23 23 40 12 23Z" fill=none stroke=#f6ead2 stroke-opacity=.07/></pattern>
<radialGradient id=vg cx=50% cy=42% r=78%>${st(58,"#020c11",0)}${st(100,"#020c11",.62)}</radialGradient>
<clipPath id=win><path d="M666 356V156Q716 80 766 156V356Z"/></clipPath></defs>
<rect width=1024 height=358 fill=url(#wp)/><g fill=#f6ead2>${stars}</g>${arches}
<g opacity=.34 stroke=#c9a24d fill=none><circle cx=512 cy=128 r=152 stroke-width=10 stroke-dasharray="26 18"/><circle cx=512 cy=128 r=118 stroke-width=4/><path d="M512-24V280M360 128H664M404 20L620 236M620 20L404 236" stroke-width=7/><circle cx=512 cy=128 r=30 fill=#0b3242/></g>
<g clip-path=url(#win)><circle cx=716 cy=146 r=80 fill=url(#mg)/><circle cx=716 cy=146 r=33 fill=#f6ead2/><circle cx=704 cy=136 r=7 fill=#e0cda2/><circle cx=728 cy=158 r=5 fill=#e0cda2/></g>
<path d="M716 92V356M666 238H766M666 306H766" stroke=#c9a24d stroke-width=2 opacity=.55/>
<path d="M0 330h1024v12H0zM0 346h1024v12H0z" fill=#0a2e3b/><rect y=346 width=1024 height=3 fill=#c9a24d opacity=.6/>
<rect y=358 width=1024 height=282 fill=url(#fw)/><ellipse cx=512 cy=520 rx=470 ry=110 fill=#e8b64c opacity=.09/>
<path d="M330 640L442 368h140l112 272Z" fill=#5d2430 opacity=.72/>
<path d="M352 640L452 368M672 640L572 368" stroke=#c9a24d stroke-width=3 opacity=.55/>
<path d="${seams}M0 392H1024M0 430H1024M0 478H1024M0 540H1024M0 600H1024" stroke=#120a05 stroke-width=3 opacity=.6/>
<path d="M0 408Q260 398 512 406T1024 404M0 456Q300 444 560 454T1024 450M0 512Q280 498 540 510T1024 506M0 574Q320 558 600 572T1024 568" stroke=#8a5a24 stroke-width=2.4 fill=none opacity=.4/>
<g fill=none stroke=#8a5a24 stroke-width=2 opacity=.45><ellipse cx=180 cy=462 rx=17 ry=5/><ellipse cx=830 cy=520 rx=22 ry=6/><ellipse cx=640 cy=446 rx=13 ry=4/><ellipse cx=330 cy=556 rx=20 ry=6/></g>${plants}${lamps}
<rect width=1024 height=640 fill=url(#vg)/></svg>`;
}
