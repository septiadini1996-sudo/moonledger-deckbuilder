import { eyes, torso, skull } from "./figure-frame.js";
export function lynxFigure(hue = "#9a7a4a") {
  const s = `stroke="#3a2413"`;
  return `<path d="M106 122Q142 116 136 86Q124 108 104 102Z" fill="${hue}" ${s}/>
<path d="M126 100Q138 94 136 88Q130 98 120 102Z" fill="#3a2413"/>
${torso(hue, "#75582e", "#b89464", "#f6ead2", "#3a2413")}
<circle cx="58" cy="112" r="4.5" fill="#6e5228"/><circle cx="100" cy="104" r="4.5" fill="#6e5228"/><circle cx="66" cy="136" r="3.6" fill="#6e5228"/>
<path d="M56 48L48 12L74 34Z M104 48L112 12L86 34Z" fill="${hue}" ${s}/>
<path d="M50 14L44 2M110 14L116 2" stroke="#1c1109" stroke-width="5" stroke-linecap="round"/>
${skull(hue, "#75582e", "#b89464", "#3a2413")}
<path d="M56 72L42 92L58 88M104 72L118 92L102 88" fill="#f6ead2" ${s}/>
${eyes(68, 92, 56, 3.8, "#7a8a2a")}
<path d="M61 47Q68 44 75 47M85 47Q92 44 99 47" stroke="#3a2413" stroke-width="3.2" fill="none"/>
<path d="M74 74L86 74L80 82Z" fill="#b85a6e"/>
<path d="M80 82Q80 90 70 91M80 82Q80 90 90 91" stroke="#1c1109" stroke-width="2.8" fill="none"/>`;
}
