// The crow: counts everything, especially your mistakes.
import { eyes } from "./figure-frame.js";

export function crowFigure(hue = "#2e3440") {
  return `
  <path d="M96 118 L136 150 L104 152 L122 132 L92 134 Z" fill="${hue}" stroke="#10141c" stroke-width="4"/>
  <ellipse cx="76" cy="108" rx="42" ry="48" fill="${hue}" stroke="#10141c" stroke-width="4"/>
  <path d="M40 84 Q16 112 36 142 Q50 114 50 94 Z" fill="#454f61" stroke="#10141c" stroke-width="4"/>
  <ellipse cx="76" cy="122" rx="24" ry="30" fill="#5a6a7a"/>
  <circle cx="76" cy="56" r="32" fill="${hue}" stroke="#10141c" stroke-width="4"/>
  <path d="M96 58 L134 70 L96 84 Q104 70 96 58 Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  ${eyes(66, 88, 52, 5)}
  <path d="M52 34 Q76 18 100 34" stroke="#7fc4c9" stroke-width="5" fill="none"/>
  <circle cx="52" cy="126" r="11" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  <text x="52" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="#6e4c12">7</text>
  <path d="M62 154 L58 166 M90 154 L94 166" stroke="#6e4c12" stroke-width="6" stroke-linecap="round"/>`;
}
