// The toad: a singer with a throat full of moonlight.
import { eyes } from "./figure-frame.js";

export function toadFigure(hue = "#4d7a3a") {
  return `
  <ellipse cx="80" cy="122" rx="56" ry="38" fill="${hue}" stroke="#223c16" stroke-width="4"/>
  <ellipse cx="80" cy="132" rx="36" ry="26" fill="#cfe0a8"/>
  <circle cx="52" cy="62" r="17" fill="${hue}" stroke="#223c16" stroke-width="4"/>
  <circle cx="108" cy="62" r="17" fill="${hue}" stroke="#223c16" stroke-width="4"/>
  <circle cx="52" cy="60" r="10" fill="#f6ead2"/>
  <circle cx="108" cy="60" r="10" fill="#f6ead2"/>
  ${eyes(52, 108, 60, 5)}
  <ellipse cx="80" cy="88" rx="42" ry="30" fill="${hue}" stroke="#223c16" stroke-width="4"/>
  <ellipse cx="80" cy="104" rx="24" ry="17" fill="#e9d9ae"/>
  <path d="M48 92 Q80 108 112 92" stroke="#223c16" stroke-width="4" fill="none"/>
  <circle cx="58" cy="80" r="5" fill="#7aa85a"/>
  <circle cx="102" cy="78" r="6" fill="#7aa85a"/>
  <circle cx="80" cy="70" r="4" fill="#7aa85a"/>
  <path d="M36 148 Q24 158 34 164 M124 148 Q136 158 126 164" stroke="#223c16" stroke-width="7" fill="none" stroke-linecap="round"/>`;
}
