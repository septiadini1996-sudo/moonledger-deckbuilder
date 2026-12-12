// The mole: velvet coat, miner's lamp, pockets full of your gold.
import { eyes } from "./figure-frame.js";

export function moleFigure(hue = "#5a4632") {
  return `
  <ellipse cx="80" cy="112" rx="48" ry="50" fill="${hue}" stroke="#241708" stroke-width="4"/>
  <ellipse cx="80" cy="128" rx="29" ry="30" fill="#a8896a"/>
  <path d="M34 104 Q8 112 16 136 Q32 130 40 118 Z" fill="#e8b8a8" stroke="#241708" stroke-width="4"/>
  <path d="M126 104 Q152 112 144 136 Q128 130 120 118 Z" fill="#e8b8a8" stroke="#241708" stroke-width="4"/>
  <circle cx="80" cy="64" r="36" fill="${hue}" stroke="#241708" stroke-width="4"/>
  <ellipse cx="80" cy="86" rx="19" ry="14" fill="#e8b8a8"/>
  ${eyes(64, 96, 58, 4)}
  <ellipse cx="80" cy="80" rx="8" ry="6" fill="#b85a6e"/>
  <path d="M72 94 L88 94 L84 106 L76 106 Z" fill="#fff6dd" stroke="#241708" stroke-width="2"/>
  <circle cx="80" cy="30" r="13" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  <circle cx="80" cy="30" r="6" fill="#fff6dd"/>
  <path d="M56 156 L52 166 M104 156 L108 166" stroke="#241708" stroke-width="7" stroke-linecap="round"/>`;
}
