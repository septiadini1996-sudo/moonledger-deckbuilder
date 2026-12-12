import { eyes, torso, skull } from "./figure-frame.js";
export function batFigure(hue = "#4a3a6e") {
  const s = `stroke="#241a3c"`;
  return `<path d="M62 86Q14 36 4 84Q20 82 22 102Q36 88 42 110Q52 94 62 106Z" fill="${hue}" ${s}/>
<path d="M98 86Q146 36 156 84Q140 82 138 102Q124 88 118 110Q108 94 98 106Z" fill="${hue}" ${s}/>
<path d="M58 90Q32 62 16 78M102 90Q128 62 144 78" stroke="#6e5a96" stroke-width="3" fill="none"/>
${torso(hue, "#352856", "#64518e", "#8a7aa8", "#241a3c")}
<path d="M60 54L50 18L76 40Z M100 54L110 18L84 40Z" fill="${hue}" ${s}/>
<path d="M61 46L57 28L70 40Z M99 46L103 28L90 40Z" fill="#a88ab0"/>
${skull(hue, "#352856", "#6e5a96", "#241a3c")}
${eyes(69, 91, 58, 4, "#c9822a")}
<path d="M62 48Q69 45 76 48M84 48Q91 45 98 48" stroke="#1c1230" stroke-width="3.4" fill="none"/>
<path d="M67 79Q80 87 93 79" stroke="#f6ead2" stroke-width="3" fill="none"/>
<path d="M70 81L75 81L72 93Z M85 81L90 81L88 93Z" fill="#fff6dd"/>`;
}
