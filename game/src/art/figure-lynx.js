// The lynx: tufted ears, spotted coat, auditor's patience.
import { eyes } from "./figure-frame.js";

export function lynxFigure(hue = "#9a7a4a") {
  return `
  <path d="M108 124 Q140 118 134 92 Q122 112 104 106 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="78" cy="120" rx="43" ry="36" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <ellipse cx="78" cy="130" rx="24" ry="23" fill="#f6ead2"/>
  <circle cx="56" cy="112" r="5" fill="#6e5228"/>
  <circle cx="98" cy="104" r="5" fill="#6e5228"/>
  <circle cx="66" cy="134" r="4" fill="#6e5228"/>
  <path d="M44 50 L38 12 L64 34 Z M112 50 L118 12 L92 34 Z" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M40 14 L34 2 M116 14 L122 2" stroke="#1c1109" stroke-width="5" stroke-linecap="round"/>
  <circle cx="78" cy="66" r="38" fill="${hue}" stroke="#3a2413" stroke-width="4"/>
  <path d="M44 78 L30 96 L48 94 M112 78 L126 96 L108 94" fill="#f6ead2" stroke="#3a2413" stroke-width="3"/>
  ${eyes(64, 92, 62)}
  <path d="M72 82 L84 82 L78 90 Z" fill="#b85a6e"/>
  <path d="M78 90 Q78 98 68 99 M78 90 Q78 98 88 99" stroke="#1c1109" stroke-width="3" fill="none"/>
  <path d="M50 152 L46 164 M106 152 L110 164" stroke="#3a2413" stroke-width="7" stroke-linecap="round"/>`;
}
