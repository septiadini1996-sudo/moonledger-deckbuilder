// The bear: a door that walks, wards itself, then falls on you.
import { eyes } from "./figure-frame.js";

export function bearFigure(hue = "#6e4a2e") {
  return `
  <ellipse cx="80" cy="112" rx="54" ry="48" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <ellipse cx="80" cy="124" rx="32" ry="32" fill="#c8a878"/>
  <path d="M30 92 Q6 104 18 130 Q34 122 40 106 Z" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <path d="M130 92 Q154 104 142 130 Q126 122 120 106 Z" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <circle cx="46" cy="40" r="15" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <circle cx="114" cy="40" r="15" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <circle cx="46" cy="40" r="7" fill="#c8a878"/>
  <circle cx="114" cy="40" r="7" fill="#c8a878"/>
  <circle cx="80" cy="64" r="40" fill="${hue}" stroke="#2e1c0e" stroke-width="4"/>
  <ellipse cx="80" cy="82" rx="20" ry="15" fill="#c8a878"/>
  ${eyes(64, 96, 58)}
  <ellipse cx="80" cy="76" rx="9" ry="7" fill="#1c1109"/>
  <path d="M80 83 L80 90 M80 90 Q70 96 64 90 M80 90 Q90 96 96 90" stroke="#1c1109" stroke-width="3" fill="none"/>
  <path d="M52 154 L48 166 M108 154 L112 166" stroke="#2e1c0e" stroke-width="8" stroke-linecap="round"/>`;
}
