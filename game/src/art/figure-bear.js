import { eyes } from "./figure-frame.js";
export function bearFigure(hue = "#6e4a2e") {
  const s = `stroke="#281708" stroke-width="4"`;
  return `<path d="M38 82 Q80 66 122 82 L128 152 L32 152Z" fill="${hue}" ${s}/>
<path d="M38 82 L34 150 L58 150 L54 90Z" fill="#4c3018"/><path d="M114 84 L128 150 L104 150 L102 92Z" fill="#8a6238"/>
<ellipse cx="80" cy="124" rx="29" ry="30" fill="#c8a878"/>
<path d="M57 112 Q69 122 80 112 Q91 122 103 112 M59 130 Q70 139 80 130 Q90 139 101 130" stroke="#a8896a" stroke-width="3.5" fill="none"/>
<path d="M36 88 Q8 100 16 134 Q34 126 42 104Z M124 88 Q152 100 144 134 Q126 126 118 104Z" fill="${hue}" ${s}/>
<path d="M18 128 L9 140 M29 132 L22 145 M142 128 L151 140 M131 132 L138 145" stroke="#f2e4c2" stroke-width="4" stroke-linecap="round"/>
<circle cx="50" cy="32" r="13" fill="${hue}" ${s}/><circle cx="110" cy="32" r="13" fill="${hue}" ${s}/>
<circle cx="50" cy="32" r="5.5" fill="#c8a878"/><circle cx="110" cy="32" r="5.5" fill="#c8a878"/>
<path d="M48 52 Q48 24 80 22 Q112 24 112 52 Q112 82 94 90 Q80 94 66 90 Q48 82 48 52Z" fill="${hue}" ${s}/>
<path d="M50 42 Q52 72 64 84 Q52 64 54 40Z" fill="#4c3018"/><path d="M102 30 Q112 52 104 78 Q108 50 96 34Z" fill="#8a6238"/>
<ellipse cx="80" cy="74" rx="19" ry="15" fill="#c8a878"/>
${eyes(66, 94, 50, 3.6, "#3a2410")}
<path d="M57 42 Q66 38 74 42 M86 42 Q94 38 103 42" stroke="#281708" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="80" cy="68" rx="8.5" ry="6.5" fill="#140d06"/>
<path d="M80 75 L80 82 M80 82 Q71 89 64 82 M80 82 Q89 89 96 82" stroke="#140d06" stroke-width="2.8" fill="none"/>
<path d="M54 94 Q80 106 106 94 L102 108 Q80 116 58 108Z" fill="#7a2e3a"/>
<path d="M50 150 L46 168 L64 168 L62 150Z M98 150 L96 168 L114 168 L110 150Z" fill="#4c3018" stroke="#281708" stroke-width="3"/>`;
}
