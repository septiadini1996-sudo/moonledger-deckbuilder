// The wolf: grey mane, long jaw, teeth kept in the ledger.
import { eyes } from "./figure-frame.js";

export function wolfFigure(hue = "#5a6a7a") {
  return `
  <path d="M108 122 Q146 116 140 78 Q126 104 104 102 Z" fill="${hue}" stroke="#22303c" stroke-width="4"/>
  <ellipse cx="76" cy="120" rx="44" ry="36" fill="${hue}" stroke="#22303c" stroke-width="4"/>
  <path d="M44 96 L34 128 L52 118 L48 140 L66 124 L70 146 L84 126 L96 142 L100 118 L114 130 L106 94 Q76 112 44 96 Z" fill="#93a5b5"/>
  <path d="M42 50 L36 16 L64 34 Z" fill="${hue}" stroke="#22303c" stroke-width="4"/>
  <path d="M110 50 L116 16 L88 34 Z" fill="${hue}" stroke="#22303c" stroke-width="4"/>
  <circle cx="76" cy="64" r="39" fill="${hue}" stroke="#22303c" stroke-width="4"/>
  <path d="M54 76 Q76 66 98 76 L92 104 Q76 114 60 104 Z" fill="#c8d4de"/>
  ${eyes(61, 91, 58)}
  <path d="M50 48 L66 54 M102 48 L86 54" stroke="#22303c" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="76" cy="88" rx="9" ry="7" fill="#141c24"/>
  <path d="M60 100 L66 100 L63 110 Z M86 100 L92 100 L89 110 Z" fill="#fff6dd"/>
  <path d="M48 152 L44 164 M104 152 L108 164" stroke="#22303c" stroke-width="7" stroke-linecap="round"/>`;
}
