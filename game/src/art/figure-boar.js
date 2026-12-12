// The boar: tusks, bristles and no respect for ward.
import { eyes } from "./figure-frame.js";

export function boarFigure(hue = "#6e3a3a") {
  return `
  <ellipse cx="80" cy="116" rx="54" ry="44" fill="${hue}" stroke="#2e1414" stroke-width="4"/>
  <ellipse cx="80" cy="128" rx="32" ry="28" fill="#a87878"/>
  <path d="M52 78 L62 58 L70 76 L80 54 L90 76 L98 58 L108 78" stroke="#2e1414" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M40 66 L26 44 L52 50 Z M120 66 L134 44 L108 50 Z" fill="${hue}" stroke="#2e1414" stroke-width="4"/>
  <circle cx="80" cy="82" r="40" fill="${hue}" stroke="#2e1414" stroke-width="4"/>
  <ellipse cx="80" cy="100" rx="21" ry="16" fill="#c89898" stroke="#2e1414" stroke-width="3"/>
  <circle cx="72" cy="100" r="4" fill="#2e1414"/>
  <circle cx="88" cy="100" r="4" fill="#2e1414"/>
  ${eyes(62, 98, 72)}
  <path d="M52 104 Q42 92 50 80 Q60 92 60 104 Z" fill="#fff6dd"/>
  <path d="M108 104 Q118 92 110 80 Q100 92 100 104 Z" fill="#fff6dd"/>
  <path d="M50 154 L46 166 M110 154 L114 166" stroke="#2e1414" stroke-width="8" stroke-linecap="round"/>`;
}
