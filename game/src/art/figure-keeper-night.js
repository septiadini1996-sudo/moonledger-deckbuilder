// Night Keeper figure.
import { eyes } from "./figure-frame.js";
export function keeperNightFigure() {
  return `<path d="M46 90 L36 162 L124 162 L114 90 Q80 74 46 90 Z" fill="#14586e" stroke="#082a36" stroke-width="4"/>
<path d="M46 90 L38 158 L62 158 L58 92 Z" fill="#0e4356"/>
<path d="M100 88 L114 90 L122 158 L104 158 Z" fill="#1b6a82"/>
<path d="M66 86 L80 158 L94 86 Q80 78 66 86 Z" fill="#f6ead2"/>
<path d="M80 92 L73 110 L80 128 L87 110 Z" fill="#b8402e"/>
<path d="M58 122 L102 122 L104 134 L56 134 Z" fill="#3a2413"/>
<rect x="74" y="121" width="13" height="14" fill="none" stroke="#e8b64c" stroke-width="3"/>
<circle cx="60" cy="104" r="3" fill="#e8b64c"/><circle cx="100" cy="104" r="3" fill="#e8b64c"/>
<rect x="104" y="100" width="36" height="46" rx="4" fill="#6e3a1d" stroke="#2e1c0e" stroke-width="3" transform="rotate(8 122 123)"/>
<text x="124" y="130" text-anchor="middle" font-size="19" fill="#e8b64c" transform="rotate(8 122 123)">◐</text>
<path d="M112 96 Q128 108 124 124" stroke="#14586e" stroke-width="13" fill="none" stroke-linecap="round"/>
<circle cx="80" cy="54" r="32" fill="#e8b898" stroke="#5a3418" stroke-width="4"/>
<path d="M52 40 Q58 82 76 86 Q56 84 50 62 Z" fill="#d9a06f"/>
<circle cx="56" cy="68" r="6" fill="#d98a6a" opacity=".55"/><circle cx="104" cy="68" r="6" fill="#d98a6a" opacity=".55"/>
<path d="M58 84 Q80 96 102 84 L98 96 Q80 104 62 96 Z" fill="#7a2e3a"/>
<path d="M92 92 L104 92 L100 116 L90 110 Z" fill="#93394a"/>
<path d="M44 50 Q46 14 80 12 Q114 14 116 50 Q102 32 80 34 Q58 32 44 50 Z" fill="#2e3440"/>
<path d="M40 30 Q80 4 120 30 L114 44 Q80 24 46 44 Z" fill="#14586e" stroke="#082a36" stroke-width="3"/>
<path d="M46 40 Q80 22 114 40" stroke="#e8b64c" stroke-width="3" fill="none"/>
<circle cx="80" cy="18" r="10" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
${eyes(68,92,56)}
<path d="M62 46 Q68 43 74 46 M86 46 Q92 43 98 46" stroke="#5a3418" stroke-width="3" fill="none"/>
<path d="M70 72 Q80 79 90 72" stroke="#5a3418" stroke-width="3" fill="none"/>
<path d="M44 98 Q22 110 28 132" stroke="#14586e" stroke-width="14" fill="none" stroke-linecap="round"/>
<circle cx="29" cy="148" r="9" fill="none" stroke="#e8b64c" stroke-width="5"/>
<path d="M29 157 L29 168 M29 163 L39 163" stroke="#e8b64c" stroke-width="5" stroke-linecap="round"/>`;
}
