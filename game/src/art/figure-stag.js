import { eyes, torso, skull } from "./figure-frame.js";
export function stagFigure(hue = "#7a5a3a") {
  const s = `stroke="#3a2413"`;
  return `<path d="M62 40Q36 28 30 4M54 32Q34 32 22 18M70 36Q58 16 62 2" stroke="#c8a878" stroke-width="5.5" fill="none" stroke-linecap="round"/>
<path d="M98 40Q124 28 130 4M106 32Q126 32 138 18M90 36Q102 16 98 2" stroke="#c8a878" stroke-width="5.5" fill="none" stroke-linecap="round"/>
${torso(hue, "#5a3f24", "#9a764e", "#e9d9ae", "#3a2413")}
<path d="M54 58L34 42L40 74Z M106 58L126 42L120 74Z" fill="${hue}" ${s}/>
${skull(hue, "#5a3f24", "#9a764e", "#3a2413")}
<path d="M63 66Q80 60 97 66L92 90Q80 96 68 90Z" fill="#e9d9ae"/>
${eyes(68, 92, 56, 3.8, "#5a3418")}
<path d="M61 47Q68 44 75 47M85 47Q92 44 99 47" stroke="#3a2413" stroke-width="3.2" fill="none"/>
<ellipse cx="80" cy="82" rx="8" ry="6" fill="#1c1109"/>
<path d="M80 88L80 94M80 94Q74 98 68 96M80 94Q86 98 92 96" stroke="#1c1109" stroke-width="2.8" fill="none"/>
<circle cx="80" cy="112" r="9" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
<path d="M80 106L80 118M74 112L86 112" stroke="#6e4c12" stroke-width="2.4"/>`;
}
