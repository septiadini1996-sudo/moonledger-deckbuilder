import { eyes, fur } from "./figure-frame.js";
export function owlFigure(hue = "#8a6a3a") {
  const s = `stroke="#33200e"`;
  return `<path d="M44 66 Q80 50 116 66 L122 148 Q80 162 38 148Z" fill="${hue}" ${s}/>
<path d="M42 78 Q14 104 26 146 Q44 122 46 92Z M118 78 Q146 104 134 146 Q116 122 114 92Z" fill="#644a22" ${s}/>
<path d="M44 70 Q46 124 60 150 Q46 118 48 78Z" fill="#6e5228"/><path d="M112 64 Q120 112 106 148 Q114 102 104 72Z" fill="#a8844c"/>
<ellipse cx="80" cy="122" rx="27" ry="34" fill="#e6d3a4"/>
<path d="M56 104 Q68 114 80 104 Q92 114 104 104 M55 120 Q68 130 80 120 Q92 130 105 120 M58 136 Q69 144 80 136 Q91 144 102 136" stroke="#b08d4e" stroke-width="3.5" fill="none"/>
${fur("M34 104 Q40 118 38 134 M126 104 Q120 118 122 134 M62 96 Q68 104 66 112 M98 96 Q92 104 94 112", "#45300f", 2.2, .55)}
<path d="M46 42 L36 8 L66 28Z M114 42 L124 8 L94 28Z" fill="${hue}" ${s}/>
<path d="M48 46 Q48 22 80 20 Q112 22 112 46 Q112 76 94 88 Q80 94 66 88 Q48 76 48 46Z" fill="${hue}" ${s}/>
<path d="M52 40 Q54 70 66 82 Q54 62 56 38Z" fill="#6e5228"/><path d="M104 30 Q112 52 104 76 Q108 50 98 34Z" fill="#a8844c"/>
<path d="M56 48 Q56 30 80 30 Q104 30 104 48 Q104 70 90 78 Q80 82 70 78 Q56 70 56 48Z" fill="#f2e4c2"/>
${eyes(66, 94, 52, 4.6, "#c9822a")}
<circle cx="66" cy="52" r="13" fill="none" stroke="#6e4c12" stroke-width="2.6"/>
<circle cx="94" cy="52" r="13" fill="none" stroke="#6e4c12" stroke-width="2.6"/>
<path d="M56 38 L72 45 M104 38 L88 45" stroke="#45300f" stroke-width="3.6" stroke-linecap="round"/>
<path d="M72 68 L88 68 L80 84Z" fill="#d99a34" stroke="#6e4c12" stroke-width="2.8"/>
<path d="M60 88 Q80 98 100 88 L96 100 Q80 106 64 100Z" fill="#1d5a4c"/>
<path d="M60 156 L52 168 M68 156 L66 168 M92 156 L90 168 M100 156 L108 168" stroke="#8a5f1c" stroke-width="5.5" stroke-linecap="round"/>`;
}
