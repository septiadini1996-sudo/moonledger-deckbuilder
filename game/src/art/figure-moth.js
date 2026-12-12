import { eyes, torso, skull } from "./figure-frame.js";
export function mothFigure(hue = "#8a7aa8") {
  const s = `stroke="#3c3054"`;
  return `<path d="M64 82Q12 32 8 86Q28 86 32 108Q48 94 64 106Z" fill="${hue}" ${s}/>
<path d="M96 82Q148 32 152 86Q132 86 128 108Q112 94 96 106Z" fill="${hue}" ${s}/>
<path d="M58 86Q34 60 18 74M102 86Q126 60 142 74" stroke="#cbbfe0" stroke-width="3" fill="none"/>
<circle cx="36" cy="78" r="10" fill="#e9d9ae"/><circle cx="124" cy="78" r="10" fill="#e9d9ae"/>
<circle cx="36" cy="78" r="4.5" fill="#3c3054"/><circle cx="124" cy="78" r="4.5" fill="#3c3054"/>
${torso("#cbbfe0", "#a08ab8", "#e2d8f0", "#f0e8f8", "#3c3054")}
<path d="M66 40Q48 16 32 20M94 40Q112 16 128 20" stroke="#3c3054" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<circle cx="32" cy="20" r="4" fill="#e8b64c"/><circle cx="128" cy="20" r="4" fill="#e8b64c"/>
${skull("#cbbfe0", "#a08ab8", "#e2d8f0", "#3c3054")}
${eyes(69, 91, 56, 4, "#6e4a8a")}
<path d="M62 47Q69 44 76 47M84 47Q91 44 98 47" stroke="#3c3054" stroke-width="3.2" fill="none"/>
<path d="M72 74Q80 80 88 74" stroke="#3c3054" stroke-width="2.8" fill="none"/>`;
}
