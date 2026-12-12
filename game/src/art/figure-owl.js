// The owl: two moon eyes and a call that buffs the room.
import { eyes } from "./figure-frame.js";

export function owlFigure(hue = "#8a6a3a") {
  return `
  <ellipse cx="80" cy="104" rx="48" ry="54" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M36 84 Q10 110 30 140 Q44 116 46 96 Z" fill="#6e5228" stroke="#3a2413" stroke-width="4"/>
  <path d="M124 84 Q150 110 130 140 Q116 116 114 96 Z" fill="#6e5228" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="80" cy="122" rx="30" ry="34" fill="#e9d9ae"/>
  <path d="M56 112 Q80 124 104 112 M56 128 Q80 140 104 128" stroke="#b99b5e" stroke-width="4" fill="none"/>
  <path d="M44 44 L36 18 L62 32 Z M116 44 L124 18 L98 32 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <circle cx="62" cy="66" r="19" fill="#f6ead2"/>
  <circle cx="98" cy="66" r="19" fill="#f6ead2"/>
  ${eyes(62, 98, 66, 7)}
  <path d="M72 82 L88 82 L80 96 Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  <path d="M62 156 L58 166 M98 156 L102 166" stroke="#6e4c12" stroke-width="6" stroke-linecap="round"/>`;
}
