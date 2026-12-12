// Owl figure.
import { eyes } from "./figure-frame.js";
export function owlFigure(hue = "#8a6a3a") {
  const s = `stroke="#3a2413" stroke-width="4"`;
  return `<ellipse cx="80" cy="104" rx="49" ry="55" fill="${hue}" ${s}/>
<path d="M36 82 Q6 110 28 144 Q46 118 47 94 Z M124 82 Q154 110 132 144 Q114 118 113 94 Z" fill="#6e5228" ${s}/>
<path d="M34 104 Q24 122 32 138 M126 104 Q136 122 128 138" stroke="#4a3517" stroke-width="4" fill="none"/>
<path d="M38 70 Q42 128 62 152 Q44 120 46 78 Z" fill="#75582c"/>
<path d="M118 62 Q128 110 112 148 Q120 104 108 70 Z" fill="#a07c46"/>
<ellipse cx="80" cy="124" rx="31" ry="35" fill="#e9d9ae"/>
<path d="M54 108 Q67 118 80 108 Q93 118 106 108 M54 124 Q67 134 80 124 Q93 134 106 124 M60 140 Q70 148 80 140 Q90 148 100 140" stroke="#b99b5e" stroke-width="4" fill="none"/>
<path d="M44 44 L34 14 L64 30 Z M116 44 L126 14 L96 30 Z" fill="${hue}" ${s}/>
<path d="M46 36 L42 24 L56 31 Z M114 36 L118 24 L104 31 Z" fill="#4a3517"/>
<circle cx="62" cy="65" r="20" fill="#f6ead2"/><circle cx="98" cy="65" r="20" fill="#f6ead2"/>
<path d="M62 45 Q80 54 98 45" stroke="#b99b5e" stroke-width="4" fill="none"/>
${eyes(62,98,65,7)}
<circle cx="62" cy="65" r="22" fill="none" stroke="#6e4c12" stroke-width="3"/>
<circle cx="98" cy="65" r="22" fill="none" stroke="#6e4c12" stroke-width="3"/>
<path d="M84 60 L76 60 M40 58 L30 52 M120 58 L130 52" stroke="#6e4c12" stroke-width="3"/>
<path d="M71 84 L89 84 L80 99 Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
<path d="M62 94 Q80 104 98 94 L94 106 Q80 112 66 106 Z" fill="#1d5a4c"/>
<path d="M58 156 L52 168 M66 156 L64 168 M94 156 L92 168 M102 156 L108 168" stroke="#6e4c12" stroke-width="6" stroke-linecap="round"/>`;
}
