import { eyes } from "./figure-frame.js";
export function moleFigure(hue = "#5a4632") {
  const s = `stroke="#201304" stroke-width="4"`;
  return `<path d="M42 84 Q80 68 118 84 L124 152 L36 152Z" fill="${hue}" ${s}/>
<path d="M42 84 L38 150 L60 150 L56 92Z" fill="#3d2c1a"/><path d="M110 86 L124 150 L102 150 L100 94Z" fill="#75604a"/>
<path d="M56 100 L104 100 L100 138 Q80 148 60 138Z" fill="#1d5a4c"/>
<path d="M56 100 L80 122 L104 100" stroke="#e8b64c" stroke-width="2.8" fill="none"/>
<path d="M38 100 Q8 108 14 138 Q32 132 42 114Z M122 100 Q152 108 146 138 Q128 132 118 114Z" fill="#dfa892" ${s}/>
<path d="M16 132 L7 143 M25 136 L18 148 M144 132 L153 143 M135 136 L142 148" stroke="#f2e4c2" stroke-width="4" stroke-linecap="round"/>
<path d="M50 52 Q50 26 80 24 Q110 26 110 52 Q110 80 94 88 Q80 92 66 88 Q50 80 50 52Z" fill="${hue}" ${s}/>
<path d="M52 42 Q54 70 65 82 Q54 62 56 40Z" fill="#3d2c1a"/><path d="M100 32 Q108 52 102 76 Q106 50 95 36Z" fill="#75604a"/>
<ellipse cx="80" cy="76" rx="18" ry="14" fill="#dfa892"/>
${eyes(66, 94, 50, 3.2, "#2c1e0e")}
<path d="M58 42 Q66 39 73 42 M87 42 Q94 39 102 42" stroke="#201304" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<ellipse cx="80" cy="70" rx="7.5" ry="5.5" fill="#a84a5e"/>
<path d="M72 86 L88 86 L84 99 L76 99Z" fill="#fff6dd" stroke="#201304" stroke-width="2"/>
<circle cx="80" cy="24" r="16" fill="#f7d98a" opacity=".32"/>
<path d="M62 32 Q80 14 98 32 L94 40 L66 40Z" fill="#33200e"/>
<circle cx="80" cy="24" r="10" fill="#e8b64c" stroke="#6e4c12" stroke-width="2.8"/><circle cx="80" cy="24" r="4.5" fill="#fff6dd"/>
<path d="M54 150 L50 168 L66 168 L64 150Z M96 150 L94 168 L110 168 L106 150Z" fill="#3d2c1a" stroke="#201304" stroke-width="3"/>`;
}
