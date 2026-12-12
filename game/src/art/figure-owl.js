import{eyes,fur}from"./figure-frame.js";
export function owlFigure(hue="#8a6a3a"){
const s=`stroke=#33200e`;
return `<path d="M44 66Q80 50 116 66L122 148Q80 162 38 148Z" fill=${hue} ${s}/>
<path d="M42 78Q14 104 26 146Q44 122 46 92ZM118 78Q146 104 134 146Q116 122 114 92Z" fill=#644a22 ${s}/>
<path d="M44 70Q46 124 60 150Q46 118 48 78Z" fill=#6e5228/><path d="M112 64Q120 112 106 148Q114 102 104 72Z" fill=#a8844c/>
<ellipse cx=80 cy=122 rx=27 ry=34 fill=#e6d3a4/>
<path d="M56 104Q68 114 80 104Q92 114 104 104M55 120Q68 130 80 120Q92 130 105 120M58 136Q69 144 80 136Q91 144 102 136" stroke=#b08d4e stroke-width=3.5 fill=none/>
${fur("M34 104Q40 118 38 134M126 104Q120 118 122 134M62 96Q68 104 66 112M98 96Q92 104 94 112","#45300f",2.2,.55)}
<path d="M46 42L36 8L66 28ZM114 42L124 8L94 28Z" fill=${hue} ${s}/>
<path d="M48 46Q48 22 80 20Q112 22 112 46Q112 76 94 88Q80 94 66 88Q48 76 48 46Z" fill=${hue} ${s}/>
<path d="M52 40Q54 70 66 82Q54 62 56 38Z" fill=#6e5228/><path d="M104 30Q112 52 104 76Q108 50 98 34Z" fill=#a8844c/>
<path d="M56 48Q56 30 80 30Q104 30 104 48Q104 70 90 78Q80 82 70 78Q56 70 56 48Z" fill=#f2e4c2/>
${eyes(66,94,52,4.6,"#c9822a")}
<circle cx=66 cy=52 r=13 fill=none stroke=#6e4c12 stroke-width=2.6/>
<circle cx=94 cy=52 r=13 fill=none stroke=#6e4c12 stroke-width=2.6/>
<path d="M56 38L72 45M104 38L88 45" stroke=#45300f stroke-width=3.6 stroke-linecap=round/>
<path d="M72 68L88 68L80 84Z" fill=#d99a34 stroke=#6e4c12 stroke-width=2.8/>
<path d="M60 88Q80 98 100 88L96 100Q80 106 64 100Z" fill=#1d5a4c/>
<path d="M60 156L52 168M68 156L66 168M92 156L90 168M100 156L108 168" stroke=#8a5f1c stroke-width=5.5 stroke-linecap=round/>`}
