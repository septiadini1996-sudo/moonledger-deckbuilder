// The fox: tall ears, cream muzzle, a tail like a stolen banner.
import { eyes } from "./figure-frame.js";

export function foxFigure(hue = "#c96a2e") {
  return `
  <path d="M104 118 Q150 128 142 84 Q138 58 118 66 Q132 96 104 104 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M132 78 Q146 92 140 112 Q128 104 126 90 Z" fill="#f6ead2"/>
  <ellipse cx="76" cy="118" rx="42" ry="36" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="76" cy="128" rx="24" ry="24" fill="#f6ead2"/>
  <path d="M40 52 L30 14 L62 34 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M112 52 L122 14 L90 34 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M42 44 L37 26 L54 36 Z" fill="#3a2413"/>
  <path d="M110 44 L115 26 L98 36 Z" fill="#3a2413"/>
  <circle cx="76" cy="66" r="38" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M48 78 Q76 118 104 78 Q96 104 76 106 Q56 104 48 78 Z" fill="#f6ead2"/>
  ${eyes(62, 90, 62)}
  <ellipse cx="76" cy="88" rx="8" ry="6" fill="#1c1109"/>
  <path d="M76 94 Q76 102 66 104 M76 94 Q76 102 86 104" stroke="#1c1109" stroke-width="3" fill="none"/>
  <circle cx="112" cy="122" r="13" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  <text x="112" y="128" text-anchor="middle" font-size="15" font-weight="bold" fill="#6e4c12">◐</text>
  <path d="M48 150 L44 162 M104 150 L108 162" stroke="#3a2413" stroke-width="7" stroke-linecap="round"/>`;
}
