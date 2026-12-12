// Fox figure.
import { eyes } from "./figure-frame.js";
export function foxFigure(hue = "#c96a2e") {
  const s = `stroke="#3a2413" stroke-width="4"`;
  return `<path d="M102 120 Q154 130 144 78 Q140 50 116 62 Q134 96 102 104 Z" fill="${hue}" ${s}/>
<path d="M130 72 Q150 88 142 116 Q128 102 125 84 Z" fill="#f6ead2"/>
<path d="M112 104 Q132 108 138 92 Q126 112 106 114 Z" fill="#a8541f"/>
<ellipse cx="76" cy="120" rx="43" ry="37" fill="${hue}" ${s}/>
<path d="M40 104 Q44 142 66 154 Q50 130 52 106 Z" fill="#a8541f"/>
<ellipse cx="76" cy="130" rx="25" ry="25" fill="#f6ead2"/>
<path d="M58 116 Q76 126 94 116" stroke="#d9c49a" stroke-width="4" fill="none"/>
<path d="M40 52 L28 10 L64 32 Z M112 52 L124 10 L88 32 Z" fill="${hue}" ${s}/>
<path d="M42 42 L36 22 L55 34 Z M110 42 L116 22 L97 34 Z" fill="#3a2413"/>
<circle cx="76" cy="64" r="39" fill="${hue}" ${s}/>
<path d="M40 50 Q44 88 60 98 Q46 80 47 52 Z" fill="#a8541f"/>
<path d="M106 36 Q120 60 110 90 Q114 58 98 40 Z" fill="#e08a4a"/>
<path d="M46 76 Q76 120 106 76 Q98 106 76 108 Q54 106 46 76 Z" fill="#f6ead2"/>
<circle cx="52" cy="74" r="6" fill="#e08a4a" opacity=".6"/><circle cx="100" cy="74" r="6" fill="#e08a4a" opacity=".6"/>
${eyes(62,90,60)}
<path d="M54 50 Q62 46 70 50 M82 50 Q90 46 98 50" stroke="#3a2413" stroke-width="3" fill="none"/>
<ellipse cx="76" cy="88" rx="8" ry="6" fill="#1c1109"/>
<path d="M76 94 Q76 103 65 105 M76 94 Q76 103 87 105" stroke="#1c1109" stroke-width="3" fill="none"/>
<path d="M46 104 L104 138" stroke="#5d3320" stroke-width="7"/>
<rect x="98" y="126" width="34" height="28" rx="6" fill="#6e3a1d" stroke="#2e1c0e" stroke-width="3" transform="rotate(-6 115 140)"/>
<path d="M100 134 L130 130" stroke="#e8b64c" stroke-width="3"/>
<circle cx="115" cy="144" r="8" fill="#e8b64c" stroke="#6e4c12" stroke-width="2"/>
<text x="115" y="149" text-anchor="middle" font-size="11" font-weight="bold" fill="#6e4c12">◐</text>
<path d="M46 150 L40 166 L56 166 L54 150 Z M98 150 L96 166 L112 166 L106 150 Z" fill="#a8541f" stroke="#3a2413" stroke-width="3"/>`;
}
