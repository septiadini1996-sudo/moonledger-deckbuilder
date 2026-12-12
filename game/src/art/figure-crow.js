import { eyes, fur, torso, skull } from "./figure-frame.js";
export function crowFigure(hue = "#2e3440") {
  const s = `stroke="#10141c"`;
  return `<path d="M100 116L140 152L106 154L126 132L94 134Z" fill="${hue}" ${s}/>
<path d="M52 88Q22 112 34 148Q50 124 54 98Z" fill="#454f61" ${s}/>
${torso(hue, "#1c222c", "#454f61", "#5a6a7a", "#10141c")}
${fur("M64 104Q72 118 70 134M96 104Q88 118 90 134", "#7fc4c9", 2, .45)}
${skull(hue, "#1c222c", "#454f61", "#10141c")}
<path d="M58 42Q80 28 102 42" stroke="#7fc4c9" stroke-width="4.5" fill="none"/>
<path d="M98 58L138 70L98 86Q106 72 98 58Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
<path d="M104 66L128 70" stroke="#6e4c12" stroke-width="2.6"/>
${eyes(66, 90, 54, 4, "#c9822a")}
<path d="M59 45Q66 42 73 45M83 45Q90 42 97 45" stroke="#10141c" stroke-width="3.2" fill="none"/>
<circle cx="54" cy="126" r="11" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
<text x="54" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="#6e4c12">7</text>`;
}
