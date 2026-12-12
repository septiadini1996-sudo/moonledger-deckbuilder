import { eyes, fur, torso, skull } from "./figure-frame.js";
export function boarFigure(hue = "#6e3a3a") {
  const s = `stroke="#2e1414"`;
  return `${torso(hue, "#4e2828", "#8a5252", "#a87878", "#2e1414")}
${fur("M60 102Q66 116 64 132M100 102Q94 116 96 132", "#2e1414", 2.4, .55)}
<path d="M56 52L40 30L64 36Z M104 52L120 30L96 36Z" fill="${hue}" ${s}/>
${skull(hue, "#4e2828", "#8a5252", "#2e1414")}
<path d="M62 40L70 24L78 38L86 22L94 38L100 26" stroke="#2e1414" stroke-width="5.5" fill="none" stroke-linecap="round"/>
${eyes(66, 94, 56, 3.8, "#8a3a1c")}
<path d="M59 47L73 51M101 47L87 51" stroke="#2e1414" stroke-width="4.4" stroke-linecap="round"/>
<ellipse cx="80" cy="80" rx="19" ry="14" fill="#c89898" ${s}/>
<circle cx="73" cy="80" r="3.6" fill="#2e1414"/><circle cx="87" cy="80" r="3.6" fill="#2e1414"/>
<path d="M68 72Q74 68 80 72" stroke="#e8c8c8" stroke-width="2.6" fill="none"/>
<path d="M56 92Q46 78 54 66Q64 78 63 92Z M104 92Q114 78 106 66Q96 78 97 92Z" fill="#fff6dd"/>`;
}
