// The Night Keeper: brass key, long coat, ledger under one arm.
import { eyes } from "./figure-frame.js";

export function keeperNightFigure() {
  return `
  <path d="M46 92 L38 158 L122 158 L114 92 Q80 76 46 92 Z" fill="#14586e" stroke="#082a36" stroke-width="4"/>
  <path d="M68 88 L80 158 L92 88 Q80 80 68 88 Z" fill="#f6ead2"/>
  <path d="M80 92 L74 108 L80 122 L86 108 Z" fill="#b8402e"/>
  <rect x="104" y="104" width="34" height="42" rx="4" fill="#6e3a1d" stroke="#2e1c0e" stroke-width="3" transform="rotate(8 121 125)"/>
  <text x="121" y="130" text-anchor="middle" font-size="19" fill="#e8b64c" transform="rotate(8 121 125)">◐</text>
  <circle cx="80" cy="56" r="32" fill="#e8b898" stroke="#5a3418" stroke-width="4"/>
  <path d="M46 52 Q48 16 80 14 Q112 16 114 52 Q100 34 80 36 Q60 34 46 52 Z" fill="#2e3440"/>
  <path d="M42 30 Q80 6 118 30 L112 42 Q80 24 48 42 Z" fill="#14586e" stroke="#082a36" stroke-width="3"/>
  <circle cx="80" cy="20" r="9" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>
  ${eyes(68, 92, 58)}
  <path d="M70 74 Q80 80 90 74" stroke="#5a3418" stroke-width="3" fill="none"/>
  <path d="M44 100 Q24 112 30 132" stroke="#14586e" stroke-width="13" fill="none" stroke-linecap="round"/>
  <circle cx="30" cy="140" r="10" fill="none" stroke="#e8b64c" stroke-width="5"/>
  <path d="M30 150 L30 164 M30 158 L40 158" stroke="#e8b64c" stroke-width="5" stroke-linecap="round"/>`;
}
