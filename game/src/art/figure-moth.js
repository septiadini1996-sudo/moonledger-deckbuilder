// The moth: moon-patterned wings, dreams that rot.
import { eyes } from "./figure-frame.js";

export function mothFigure(hue = "#8a7aa8") {
  return `
  <path d="M66 76 Q14 34 10 84 Q30 84 34 104 Q50 92 66 104 Z" fill="${hue}" stroke="#3c3054" stroke-width="4"/>
  <path d="M94 76 Q146 34 150 84 Q130 84 126 104 Q110 92 94 104 Z" fill="${hue}" stroke="#3c3054" stroke-width="4"/>
  <circle cx="38" cy="76" r="11" fill="#e9d9ae"/>
  <circle cx="122" cy="76" r="11" fill="#e9d9ae"/>
  <circle cx="38" cy="76" r="5" fill="#3c3054"/>
  <circle cx="122" cy="76" r="5" fill="#3c3054"/>
  <ellipse cx="80" cy="110" rx="27" ry="44" fill="#cbbfe0" stroke="#3c3054" stroke-width="4"/>
  <path d="M62 92 Q80 100 98 92 M62 112 Q80 120 98 112 M64 132 Q80 140 96 132" stroke="#8a7aa8" stroke-width="4" fill="none"/>
  <path d="M66 44 Q48 22 34 26 M94 44 Q112 22 126 26" stroke="#3c3054" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="80" cy="58" r="26" fill="#cbbfe0" stroke="#3c3054" stroke-width="4"/>
  ${eyes(70, 90, 56, 5)}
  <path d="M72 72 Q80 78 88 72" stroke="#3c3054" stroke-width="3" fill="none"/>
  <path d="M68 152 L64 164 M92 152 L96 164" stroke="#3c3054" stroke-width="6" stroke-linecap="round"/>`;
}
