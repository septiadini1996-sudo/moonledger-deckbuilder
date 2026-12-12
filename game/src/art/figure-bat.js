// The bat: wings like torn curtains, fangs like punctuation.
import { eyes } from "./figure-frame.js";

export function batFigure(hue = "#4a3a6e") {
  return `
  <path d="M62 78 Q18 40 6 78 Q22 78 24 96 Q38 84 44 104 Q54 90 64 100 Z" fill="${hue}" stroke="#241a3c" stroke-width="4"/>
  <path d="M98 78 Q142 40 154 78 Q138 78 136 96 Q122 84 116 104 Q106 90 96 100 Z" fill="${hue}" stroke="#241a3c" stroke-width="4"/>
  <ellipse cx="80" cy="106" rx="34" ry="42" fill="${hue}" stroke="#241a3c" stroke-width="4"/>
  <ellipse cx="80" cy="118" rx="19" ry="26" fill="#8a7aa8"/>
  <path d="M54 52 L46 20 L72 40 Z M106 52 L114 20 L88 40 Z" fill="${hue}" stroke="#241a3c" stroke-width="4"/>
  <circle cx="80" cy="66" r="30" fill="${hue}" stroke="#241a3c" stroke-width="4"/>
  ${eyes(68, 92, 62, 5.5)}
  <path d="M64 82 Q80 92 96 82" stroke="#f6ead2" stroke-width="3" fill="none"/>
  <path d="M68 84 L73 84 L70 96 Z M87 84 L92 84 L90 96 Z" fill="#fff6dd"/>
  <path d="M66 148 L62 160 M94 148 L98 160" stroke="#241a3c" stroke-width="6" stroke-linecap="round"/>`;
}
