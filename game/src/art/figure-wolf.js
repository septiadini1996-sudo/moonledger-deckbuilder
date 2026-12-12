import { eyes, fur } from "./figure-frame.js";
export function wolfFigure(hue = "#5a6a7a") {
  const s = `stroke="#1e2a36"`;
  return `<path d="M104 118 Q152 112 146 58 Q140 96 108 96Z" fill="${hue}" ${s}/>
<path d="M128 96 Q146 84 144 62 Q136 90 118 96Z" fill="#93a5b5"/>
<path d="M48 92 Q76 78 104 92 L112 150 L40 150Z" fill="${hue}" ${s}/>
<path d="M48 92 L42 148 L62 148 L58 98Z" fill="#3c4c5e"/><path d="M98 92 L112 148 L94 148 L92 100Z" fill="#74879a"/>
<path d="M56 96 L46 124 L60 112 L54 138 L70 118 L76 142 L86 118 L96 138 L94 110 L106 124 L100 94 Q76 108 56 96Z" fill="#aebfcd"/>
<path d="M46 44 L38 6 L68 28Z M106 44 L114 6 L84 28Z" fill="${hue}" ${s}/>
<path d="M48 36 L44 16 L60 28Z M104 36 L108 16 L92 28Z" fill="#26333f"/>
<path d="M44 52 Q44 24 76 22 Q108 24 108 52 L116 76 L102 72 L108 92 L92 82 Q76 90 60 82 L44 92 L50 72 L36 76Z" fill="${hue}" ${s}/>
<path d="M46 44 Q48 74 60 84 Q48 64 50 42Z" fill="#3c4c5e"/><path d="M100 32 Q110 54 102 78 Q106 52 94 36Z" fill="#8496a8"/>
${fur("M52 34 Q58 46 56 60 M100 34 Q96 48 98 62 M60 104 Q66 118 64 134 M92 104 Q86 118 88 134 M50 66 Q56 76 54 86 M102 66 Q96 76 98 86", "#33424f", 2.2, .6)}
<path d="M58 66 Q76 58 94 66 L88 94 Q76 102 64 94Z" fill="#c8d4de"/>
${eyes(63, 89, 50, 3.8, "#b8762a")}
<path d="M50 40 L68 47 M102 40 L84 47" stroke="#1e2a36" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="76" cy="82" rx="9" ry="6.5" fill="#10161e"/>
<path d="M62 94 L68 94 L65 106Z M84 94 L90 94 L87 106Z" fill="#fff6dd"/>
<path d="M54 104 Q76 114 98 104 L96 114 Q76 122 56 114Z" fill="#7a2e3a"/>
<circle cx="76" cy="117" r="6.5" fill="#e8b64c" stroke="#6e4c12" stroke-width="2"/>
<path d="M48 148 L44 168 L62 168 L60 148Z M92 148 L90 168 L108 168 L104 148Z" fill="#3c4c5e" stroke="#1e2a36" stroke-width="3"/>`;
}
