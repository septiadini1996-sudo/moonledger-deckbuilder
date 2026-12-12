import{eyes}from"./figure-frame.js";
export function bearFigure(hue="#6e4a2e"){
const s=`stroke=#281708`;
return `<path d="M38 82Q80 66 122 82L128 152L32 152Z" fill=${hue} ${s}/>
<path d="M38 82L34 150L58 150L54 90Z" fill=#4c3018/><path d="M114 84L128 150L104 150L102 92Z" fill=#8a6238/>
<ellipse cx=80 cy=124 rx=29 ry=30 fill=#c8a878/>
<path d="M57 112Q69 122 80 112Q91 122 103 112M59 130Q70 139 80 130Q90 139 101 130" stroke=#a8896a stroke-width=3.5 fill=none/>
<path d="M36 88Q8 100 16 134Q34 126 42 104ZM124 88Q152 100 144 134Q126 126 118 104Z" fill=${hue} ${s}/>
<path d="M18 128L9 140M29 132L22 145M142 128L151 140M131 132L138 145" stroke=#f2e4c2/>
<circle cx=50 cy=32 r=13 fill=${hue} ${s}/><circle cx=110 cy=32 r=13 fill=${hue} ${s}/>
<circle cx=50 cy=32 r=5.5 fill=#c8a878/><circle cx=110 cy=32 r=5.5 fill=#c8a878/>
<path d="M48 52Q48 24 80 22Q112 24 112 52Q112 82 94 90Q80 94 66 90Q48 82 48 52Z" fill=${hue} ${s}/>
<path d="M50 42Q52 72 64 84Q52 64 54 40Z" fill=#4c3018/><path d="M102 30Q112 52 104 78Q108 50 96 34Z" fill=#8a6238/>
<ellipse cx=80 cy=74 rx=19 ry=15 fill=#c8a878/>
${eyes(66,94,50,3.6,"#3a2410")}
<path d="M57 42Q66 38 74 42M86 42Q94 38 103 42" stroke=#281708 fill=none/>
<ellipse cx=80 cy=68 rx=8.5 ry=6.5 fill=#140d06/>
<path d="M80 75L80 82M80 82Q71 89 64 82M80 82Q89 89 96 82" stroke=#140d06 stroke-width=2.8 fill=none/>
<path d="M54 94Q80 106 106 94L102 108Q80 116 58 108Z" fill=#7a2e3a/>
<path d="M50 150L46 168L64 168L62 150ZM98 150L96 168L114 168L110 150Z" fill=#4c3018 stroke=#281708 stroke-width=3/>`}
