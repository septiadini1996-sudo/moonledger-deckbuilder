// Wolf figure.
import { eyes } from "./figure-frame.js";
export function wolfFigure(hue = "#5a6a7a") {
  const s = `stroke="#22303c" stroke-width="4"`;
  return `<path d="M106 124 Q150 118 142 72 Q128 102 102 100 Z" fill="${hue}" ${s}/>
<path d="M126 104 Q142 96 140 78 Q132 96 118 100 Z" fill="#93a5b5"/>
<ellipse cx="76" cy="122" rx="45" ry="37" fill="${hue}" ${s}/>
<path d="M38 104 Q40 146 76 158 Q58 138 56 108 Z" fill="#43536a"/>
<path d="M100 96 Q122 116 112 146 Q104 120 92 104 Z" fill="#74879a"/>
<path d="M44 94 L32 128 L52 116 L46 142 L66 122 L70 148 L84 124 L96 144 L100 116 L116 132 L107 92 Q76 112 44 94 Z" fill="#93a5b5"/>
<path d="M52 104 L46 126 L62 114 L60 134 L74 118 L82 136 L90 116 L102 128 L98 102 Q76 116 52 104 Z" fill="#c8d4de"/>
<path d="M42 50 L34 12 L66 32 Z M110 50 L118 12 L86 32 Z" fill="${hue}" ${s}/>
<path d="M44 42 L40 24 L56 34 Z M108 42 L112 24 L96 34 Z" fill="#2c3846"/>
<circle cx="76" cy="62" r="40" fill="${hue}" ${s}/>
<path d="M40 52 Q44 92 62 100 Q46 84 46 54 Z" fill="#43536a"/>
<path d="M104 38 Q118 62 108 92 Q112 60 96 42 Z" fill="#74879a"/>
<path d="M52 74 Q76 62 100 74 L93 106 Q76 118 59 106 Z" fill="#c8d4de"/>
<path d="M64 84 Q76 78 88 84 L84 102 Q76 108 68 102 Z" fill="#e4ecf2"/>
${eyes(61,91,56)}
<path d="M48 44 L67 52 M104 44 L85 52" stroke="#22303c" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="76" cy="87" rx="10" ry="7" fill="#141c24"/><circle cx="72" cy="84" r="2.4" fill="#5a6a7a"/>
<path d="M58 100 L65 100 L61 112 Z M87 100 L94 100 L91 112 Z M70 104 L76 104 L73 112 Z" fill="#fff6dd"/>
<path d="M50 112 Q76 124 102 112 L100 122 Q76 132 52 122 Z" fill="#7a2e3a"/>
<circle cx="76" cy="126" r="7" fill="#e8b64c" stroke="#6e4c12" stroke-width="2"/>
<path d="M46 150 L40 166 L56 166 L54 150 Z M98 150 L96 166 L112 166 L106 150 Z" fill="#43536a" stroke="#22303c" stroke-width="3"/>`;
}
