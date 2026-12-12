// The stag: antlers like a chandelier, charge like a verdict.
import { eyes } from "./figure-frame.js";

export function stagFigure(hue = "#7a5a3a") {
  return `
  <path d="M58 44 Q34 30 30 6 M48 34 Q30 34 20 22 M66 40 Q52 20 56 4" stroke="#c8a878" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M102 44 Q126 30 130 6 M112 34 Q130 34 140 22 M94 40 Q108 20 104 4" stroke="#c8a878" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="80" cy="122" rx="44" ry="36" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="80" cy="130" rx="25" ry="24" fill="#e9d9ae"/>
  <path d="M44 62 L28 48 L34 78 Z M116 62 L132 48 L126 78 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="80" cy="76" rx="32" ry="40" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="80" cy="100" rx="17" ry="14" fill="#e9d9ae"/>
  ${eyes(66, 94, 68)}
  <ellipse cx="80" cy="96" rx="8" ry="6" fill="#1c1109"/>
  <path d="M80 102 L80 108" stroke="#1c1109" stroke-width="3"/>
  <circle cx="80" cy="128" r="10" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  <path d="M54 152 L50 164 M106 152 L110 164" stroke="#3a2413" stroke-width="7" stroke-linecap="round"/>`;
}
