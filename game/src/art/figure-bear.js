// Bear figure.
import { eyes } from "./figure-frame.js";
export function bearFigure(hue = "#6e4a2e") {
  const s = `stroke="#2e1c0e" stroke-width="4"`;
  return `<ellipse cx="80" cy="112" rx="54" ry="48" fill="${hue}" ${s}/>
<path d="M32 84 Q36 140 60 156 Q42 120 44 90 Z" fill="#54371f"/>
<path d="M118 72 Q136 108 124 148 Q128 104 110 78 Z" fill="#8a6238"/>
<ellipse cx="80" cy="126" rx="32" ry="31" fill="#c8a878"/>
<path d="M56 116 Q68 126 80 116 Q92 126 104 116 M58 134 Q69 143 80 134 Q91 143 102 134" stroke="#a8896a" stroke-width="4" fill="none"/>
<path d="M30 92 Q4 104 16 132 Q34 124 40 106 Z M130 92 Q156 104 144 132 Q126 124 120 106 Z" fill="${hue}" ${s}/>
<path d="M18 126 L10 136 M28 130 L22 142 M142 126 L150 136 M132 130 L138 142" stroke="#f6ead2" stroke-width="4" stroke-linecap="round"/>
<circle cx="46" cy="38" r="16" fill="${hue}" ${s}/><circle cx="114" cy="38" r="16" fill="${hue}" ${s}/>
<circle cx="46" cy="38" r="7" fill="#c8a878"/><circle cx="114" cy="38" r="7" fill="#c8a878"/>
<circle cx="80" cy="62" r="41" fill="${hue}" ${s}/>
<path d="M44 44 Q48 86 64 98 Q48 76 50 48 Z" fill="#54371f"/>
<path d="M108 34 Q124 60 114 92 Q118 58 100 40 Z" fill="#8a6238"/>
<ellipse cx="80" cy="81" rx="21" ry="16" fill="#c8a878"/>
${eyes(64,96,56)}
<path d="M56 46 Q64 42 72 46 M88 46 Q96 42 104 46" stroke="#2e1c0e" stroke-width="4" fill="none"/>
<ellipse cx="80" cy="75" rx="9" ry="7" fill="#1c1109"/>
<path d="M80 82 L80 89 M80 89 Q70 96 63 89 M80 89 Q90 96 97 89" stroke="#1c1109" stroke-width="3" fill="none"/>
<path d="M54 98 Q80 110 106 98 L102 112 Q80 120 58 112 Z" fill="#7a2e3a"/>
<path d="M50 154 L44 168 L62 168 L60 154 Z M100 154 L98 168 L116 168 L110 154 Z" fill="#54371f" stroke="#2e1c0e" stroke-width="3"/>`;
}
