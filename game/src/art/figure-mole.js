import{eyes}from"./figure-frame.js";
export function moleFigure(hue="#5a4632"){
const s=`stroke=#201304`;
return `<path d="M42 84Q80 68 118 84L124 152L36 152Z" fill=${hue} ${s}/>
<path d="M42 84L38 150L60 150L56 92Z" fill=#3d2c1a/><path d="M110 86L124 150L102 150L100 94Z" fill=#75604a/>
<path d="M56 100L104 100L100 138Q80 148 60 138Z" fill=#1d5a4c/>
<path d="M56 100L80 122L104 100" stroke=#e8b64c stroke-width=2.8 fill=none/>
<path d="M38 100Q8 108 14 138Q32 132 42 114ZM122 100Q152 108 146 138Q128 132 118 114Z" fill=#dfa892 ${s}/>
<path d="M16 132L7 143M25 136L18 148M144 132L153 143M135 136L142 148" stroke=#f2e4c2/>
<path d="M50 52Q50 26 80 24Q110 26 110 52Q110 80 94 88Q80 92 66 88Q50 80 50 52Z" fill=${hue} ${s}/>
<path d="M52 42Q54 70 65 82Q54 62 56 40Z" fill=#3d2c1a/><path d="M100 32Q108 52 102 76Q106 50 95 36Z" fill=#75604a/>
<ellipse cx=80 cy=76 rx=18 ry=14 fill=#dfa892/>
${eyes(66,94,50,3.2,"#2c1e0e")}
<path d="M58 42Q66 39 73 42M87 42Q94 39 102 42" stroke=#201304 stroke-width=3.2 fill=none/>
<ellipse cx=80 cy=70 rx=7.5 ry=5.5 fill=#a84a5e/>
<path d="M72 86L88 86L84 99L76 99Z" fill=#fff6dd stroke=#201304 stroke-width=2/>
<circle cx=80 cy=24 r=16 fill=#f7d98a opacity=.32/>
<path d="M62 32Q80 14 98 32L94 40L66 40Z" fill=#33200e/>
<circle cx=80 cy=24 r=10 fill=#e8b64c stroke=#6e4c12 stroke-width=2.8/><circle cx=80 cy=24 r=4.5 fill=#fff6dd/>
<path d="M54 150L50 168L66 168L64 150ZM96 150L94 168L110 168L106 150Z" fill=#3d2c1a stroke=#201304 stroke-width=3/>`}
