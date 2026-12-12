import{eyes,fur}from"./figure-frame.js";
export function wolfFigure(hue="#5a6a7a"){
const s=`stroke=#1e2a36`;
return `<path d="M104 118Q152 112 146 58Q140 96 108 96Z" fill=${hue} ${s}/>
<path d="M128 96Q146 84 144 62Q136 90 118 96Z" fill=#93a5b5/>
<path d="M48 92Q76 78 104 92L112 150L40 150Z" fill=${hue} ${s}/>
<path d="M48 92L42 148L62 148L58 98Z" fill=#3c4c5e/><path d="M98 92L112 148L94 148L92 100Z" fill=#74879a/>
<path d="M56 96L46 124L60 112L54 138L70 118L76 142L86 118L96 138L94 110L106 124L100 94Q76 108 56 96Z" fill=#aebfcd/>
<path d="M46 44L38 6L68 28ZM106 44L114 6L84 28Z" fill=${hue} ${s}/>
<path d="M48 36L44 16L60 28ZM104 36L108 16L92 28Z" fill=#26333f/>
<path d="M44 52Q44 24 76 22Q108 24 108 52L116 76L102 72L108 92L92 82Q76 90 60 82L44 92L50 72L36 76Z" fill=${hue} ${s}/>
<path d="M46 44Q48 74 60 84Q48 64 50 42Z" fill=#3c4c5e/><path d="M100 32Q110 54 102 78Q106 52 94 36Z" fill=#8496a8/>
${fur("M52 34Q58 46 56 60M100 34Q96 48 98 62M60 104Q66 118 64 134M92 104Q86 118 88 134M50 66Q56 76 54 86M102 66Q96 76 98 86","#33424f",2.2,.6)}
<path d="M58 66Q76 58 94 66L88 94Q76 102 64 94Z" fill=#c8d4de/>
${eyes(63,89,50,3.8,"#b8762a")}
<path d="M50 40L68 47M102 40L84 47" stroke=#1e2a36 stroke-width=5 stroke-linecap=round/>
<ellipse cx=76 cy=82 rx=9 ry=6.5 fill=#10161e/>
<path d="M62 94L68 94L65 106ZM84 94L90 94L87 106Z" fill=#fff6dd/>
<path d="M54 104Q76 114 98 104L96 114Q76 122 56 114Z" fill=#7a2e3a/>
<circle cx=76 cy=117 r=6.5 fill=#e8b64c stroke=#6e4c12 stroke-width=2/>
<path d="M48 148L44 168L62 168L60 148ZM92 148L90 168L108 168L104 148Z" fill=#3c4c5e stroke=#1e2a36 stroke-width=3/>`}
