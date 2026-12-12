// The Wane Witch: crescent hat, rot-green cloak, patient smile.
import { eyes } from "./figure-frame.js";

export function keeperWitchFigure() {
  return `
  <path d="M44 96 L34 158 L126 158 L116 96 Q80 78 44 96 Z" fill="#2e5a2e" stroke="#142c14" stroke-width="4"/>
  <path d="M66 92 L80 158 L94 92 Q80 84 66 92 Z" fill="#e9d9ae"/>
  <circle cx="80" cy="58" r="31" fill="#d8a878" stroke="#5a3418" stroke-width="4"/>
  <path d="M48 66 Q44 110 56 124 L64 84 Z M112 66 Q116 110 104 124 L96 84 Z" fill="#4a3a6e"/>
  <path d="M36 44 Q80 26 124 44 L116 56 Q80 42 44 56 Z" fill="#2e5a2e" stroke="#142c14" stroke-width="3"/>
  <path d="M56 40 Q64 6 96 2 Q84 22 92 42 Q74 32 56 40 Z" fill="#2e5a2e" stroke="#142c14" stroke-width="3"/>
  <text x="104" y="24" font-size="21" fill="#e8b64c">🌙</text>
  ${eyes(68, 92, 60)}
  <path d="M70 76 Q80 83 90 76" stroke="#5a3418" stroke-width="3" fill="none"/>
  <path d="M116 102 Q138 112 134 134" stroke="#2e5a2e" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path d="M134 134 L142 96" stroke="#6e4a2e" stroke-width="6" stroke-linecap="round"/>
  <circle cx="143" cy="90" r="10" fill="#a8d88a" stroke="#2e5a2e" stroke-width="3"/>`;
}
