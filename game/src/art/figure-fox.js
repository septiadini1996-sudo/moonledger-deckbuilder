import { eyes, fur } from "./figure-frame.js";
export function foxFigure(hue = "#c96a2e") {
  const s = `stroke="#33200e"`;
  return `<path d="M100 112 Q156 124 148 64 Q146 34 118 50 Q138 88 102 96Z" fill="${hue}" ${s}/>
<path d="M132 58 Q152 78 146 112 Q132 94 128 72Z" fill="#f2e4c2"/>
<path d="M50 90 Q76 78 102 90 L110 150 L42 150Z" fill="${hue}" ${s}/>
<path d="M50 90 L44 148 L62 148 L58 96Z" fill="#9c4c1a"/><path d="M96 90 L110 148 L94 148 L92 98Z" fill="#dd8440"/>
<ellipse cx="76" cy="126" rx="22" ry="27" fill="#f2e4c2"/>
${fur("M64 108 Q70 122 68 138 M88 108 Q82 122 84 138 M126 76 Q134 92 132 108", "#9c4c1a", 2.2, .55)}
<path d="M44 46 L32 4 L66 28Z M108 46 L120 4 L86 28Z" fill="${hue}" ${s}/>
<path d="M46 36 L40 14 L58 28Z M106 36 L112 14 L94 28Z" fill="#33200e"/>
<path d="M46 50 Q46 24 76 22 Q106 24 106 50 L112 72 L98 66 Q94 90 76 96 Q58 90 54 66 L40 72Z" fill="${hue}" ${s}/>
<path d="M48 42 Q50 68 60 78 Q50 60 52 40Z" fill="#9c4c1a"/><path d="M98 30 Q108 50 100 72 Q104 48 92 34Z" fill="#e89a58"/>
<path d="M54 62 Q76 52 98 62 Q92 88 76 94 Q60 88 54 62Z" fill="#f2e4c2"/>
${eyes(64, 88, 50, 3.6, "#8a5a1c")}
<path d="M54 42 Q63 38 72 42 M80 42 Q89 38 98 42" stroke="#33200e" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<ellipse cx="76" cy="84" rx="7.5" ry="5.5" fill="#180f06"/>
<path d="M76 90 Q76 97 67 98 M76 90 Q76 97 85 98" stroke="#180f06" stroke-width="2.8" fill="none"/>
<path d="M48 100 L106 136" stroke="#4e2a16" stroke-width="7"/>
<rect x="100" y="124" width="33" height="27" rx="6" fill="#6e3a1d" stroke="#2e1c0e" stroke-width="3" transform="rotate(-6 116 138)"/>
<circle cx="116" cy="138" r="7.5" fill="#e8b64c" stroke="#6e4c12" stroke-width="2"/>
<path d="M50 148 L46 168 L62 168 L60 148Z M92 148 L90 168 L106 168 L102 148Z" fill="#33200e" stroke="#1c1109" stroke-width="3"/>`;
}
