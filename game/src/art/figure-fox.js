import{eyes,fur}from"./figure-frame.js";
export function foxFigure(hue="#c96a2e"){
const s=`stroke=#33200e`;
return `<path d="M100 112Q156 124 148 64Q146 34 118 50Q138 88 102 96Z" fill=${hue} ${s}/>
<path d="M132 58Q152 78 146 112Q132 94 128 72Z" fill=#f2e4c2/>
<path d="M50 90Q76 78 102 90L110 150L42 150Z" fill=${hue} ${s}/>
<path d="M50 90L44 148L62 148L58 96Z" fill=#9c4c1a/><path d="M96 90L110 148L94 148L92 98Z" fill=#dd8440/>
<ellipse cx=76 cy=126 rx=22 ry=27 fill=#f2e4c2/>
${fur("M64 108Q70 122 68 138M88 108Q82 122 84 138M126 76Q134 92 132 108","#9c4c1a",2.2,.55)}
<path d="M44 46L32 4L66 28ZM108 46L120 4L86 28Z" fill=${hue} ${s}/>
<path d="M46 36L40 14L58 28ZM106 36L112 14L94 28Z" fill=#33200e/>
<path d="M46 50Q46 24 76 22Q106 24 106 50L112 72L98 66Q94 90 76 96Q58 90 54 66L40 72Z" fill=${hue} ${s}/>
<path d="M48 42Q50 68 60 78Q50 60 52 40Z" fill=#9c4c1a/><path d="M98 30Q108 50 100 72Q104 48 92 34Z" fill=#e89a58/>
<path d="M54 62Q76 52 98 62Q92 88 76 94Q60 88 54 62Z" fill=#f2e4c2/>
${eyes(64,88,50,3.6,"#8a5a1c")}
<path d="M54 42Q63 38 72 42M80 42Q89 38 98 42" stroke=#33200e stroke-width=3.2 fill=none stroke-linecap=round/>
<ellipse cx=76 cy=84 rx=7.5 ry=5.5 fill=#180f06/>
<path d="M76 90Q76 97 67 98M76 90Q76 97 85 98" stroke=#180f06 stroke-width=2.8 fill=none/>
<path d="M48 100L106 136" stroke=#4e2a16 stroke-width=7/>
<rect x=100 y=124 width=33 height=27 rx=6 fill=#6e3a1d stroke=#2e1c0e stroke-width=3 transform="rotate(-6 116 138)"/>
<circle cx=116 cy=138 r=7.5 fill=#e8b64c stroke=#6e4c12 stroke-width=2/>
<path d="M50 148L46 168L62 168L60 148ZM92 148L90 168L106 168L102 148Z" fill=#33200e stroke=#1c1109 stroke-width=3/>`}
