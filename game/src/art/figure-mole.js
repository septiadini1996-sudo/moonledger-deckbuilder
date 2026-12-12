// Mole figure.
import { eyes } from "./figure-frame.js";
export function moleFigure(hue = "#5a4632") {
  const s = `stroke="#241708" stroke-width="4"`;
  return `<ellipse cx="80" cy="112" rx="48" ry="50" fill="${hue}" ${s}/>
<path d="M38 78 Q40 134 62 156 Q46 118 48 84 Z" fill="#43331f"/>
<path d="M112 66 Q128 104 116 146 Q122 102 104 72 Z" fill="#75604a"/>
<ellipse cx="80" cy="130" rx="29" ry="29" fill="#a8896a"/>
<path d="M56 104 L104 104 L100 140 Q80 150 60 140 Z" fill="#1d5a4c"/>
<path d="M56 104 L80 126 L104 104" stroke="#e8b64c" stroke-width="3" fill="none"/>
<circle cx="80" cy="134" r="5" fill="#e8b64c"/>
<path d="M34 104 Q6 112 14 138 Q32 132 40 118 Z M126 104 Q154 112 146 138 Q128 132 120 118 Z" fill="#e8b8a8" ${s}/>
<path d="M16 132 L8 142 M24 136 L18 148 M144 132 L152 142 M136 136 L142 148" stroke="#f6ead2" stroke-width="4" stroke-linecap="round"/>
<circle cx="80" cy="62" r="37" fill="${hue}" ${s}/>
<path d="M48 44 Q52 82 66 94 Q50 74 52 48 Z" fill="#43331f"/>
<ellipse cx="80" cy="85" rx="20" ry="15" fill="#e8b8a8"/>
<circle cx="54" cy="74" r="6" fill="#d98a6a" opacity=".5"/><circle cx="106" cy="74" r="6" fill="#d98a6a" opacity=".5"/>
${eyes(64,96,56,4)}
<ellipse cx="80" cy="79" rx="8" ry="6" fill="#b85a6e"/>
<path d="M72 93 L88 93 L84 106 L76 106 Z" fill="#fff6dd" stroke="#241708" stroke-width="2"/>
<circle cx="80" cy="28" r="17" fill="#f7d98a" opacity=".35"/>
<path d="M64 34 Q80 18 96 34 L92 42 L68 42 Z" fill="#3a2413"/>
<circle cx="80" cy="28" r="11" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
<circle cx="80" cy="28" r="5" fill="#fff6dd"/>
<path d="M54 156 L48 168 L64 168 L62 156 Z M98 156 L96 168 L112 168 L106 156 Z" fill="#43331f" stroke="#241708" stroke-width="3"/>`;
}
