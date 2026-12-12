import { cardIcon } from "../ui/card-view.js";
export const ROOM_NAMES = { fight: "FIGHT", elite: "ELITE", boss: "BOSS", shop: "PEDLAR", event: "EVENT", hearth: "HEARTH", chest: "CHEST" };
// Every small mark is our own SVG illustration, never an emoji glyph.
const MARKS = {
  swords: `<path d="M9 5l24 28M39 5L15 33" stroke="#4a6a7a" stroke-width="5.5" stroke-linecap="round"/><path d="M9 5l24 28M39 5L15 33" stroke="#b8d0dc" stroke-width="2.2" stroke-linecap="round"/><path d="M7 29l7 7M41 29l-7 7" stroke="#c98f2e" stroke-width="4.5" stroke-linecap="round"/>`,
  crown: `<path d="M6 38L4 13l12 10 8-15 8 15 12-10-2 25z" fill="#e8b64c" stroke="#7a4a12" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="30" r="3.5" fill="#b8402e"/>`,
  coin: `<circle cx="24" cy="24" r="19" fill="#e8b64c" stroke="#9a6a14" stroke-width="3"/><path d="M29 15a10 10 0 1 0 4 15 12 12 0 0 1-4-15z" fill="#9a6a14"/>`,
  quest: `<circle cx="24" cy="24" r="19" fill="#7a3fa0" stroke="#4a2566" stroke-width="3"/><text x="24" y="35" text-anchor="middle" font-size="30" fill="#f6ead2">?</text>`,
  chest: `<path d="M7 21a17 11 0 0 1 34 0v18H7z" fill="#a8702e" stroke="#5a3a12" stroke-width="2.5"/><rect x="21" y="17" width="6" height="22" fill="#e8b64c"/><circle cx="24" cy="29" r="3" fill="#3a2413"/>`,
  hand: `<path d="M15 44V24a4 4 0 0 1 8 0V12a4 4 0 0 1 8 0v10V10a4 4 0 0 1 8 0v16c0 10-6 18-13 18zM15 32c-5-2-8-6-7-10 4 0 7 3 8 6" fill="#e8b48a" stroke="#8a5a33" stroke-width="2.4" stroke-linejoin="round"/>`,
  flask: `<path d="M20 5h8M22 5v11L12 37a5 5 0 0 0 5 6h14a5 5 0 0 0 5-6L26 16V5" fill="#d8f4fa88" stroke="#7fc4c9" stroke-width="2.6"/><path d="M15 31h18l3 6a4 4 0 0 1-4 5H16a4 4 0 0 1-4-5z" fill="COLOR"/>`,
};
const FAMILY_MARK = { flame: "EMBER", shield: "WARDEN", moon: "WANE" };
export function mark(name, size = 20, color = "#2ea8c4") {
  if (FAMILY_MARK[name]) return cardIcon(FAMILY_MARK[name], size);
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" style="vertical-align:-4px">${(MARKS[name] || MARKS.coin).replace("COLOR", color)}</svg>`;
}
export const COIN = mark("coin", 16), FLAME = mark("flame", 30);
// Crowned eclipse boss mark: a different class of room.
export function bossMark(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round">`
    + `<circle r="20" fill="#e8b64c" opacity=".45"/><circle r="17" fill="#b8402e"/><circle r="14.5" fill="#12262e"/>`
    + `<path d="M-13-6A14.5 14.5 0 0 1 6-13" stroke="#ffd76a" stroke-width="2" fill="none"/>`
    + `<path d="M-10-11v-8l5 5 5-6 5 6 5-5v8Z" fill="#e8b64c" stroke="#7a4a12"/><circle cy="-14" r="1.8" fill="#b8402e"/>`
    + `<path d="M-9-2l6.5-2-1 4-5 .5Z M9-2l-6.5-2 1 4 5 .5Z" fill="#ffd76a"/>`
    + `<path d="M-7 6Q0 11 7 6" stroke="#f9efdb" stroke-width="1.8" fill="none"/>`
    + `<path d="M-5.5 7L-4 10.5-2.8 7.8ZM5.5 7 4 10.5 2.8 7.8Z" fill="#f9efdb"/></g>`;
}
const TONIC_HUE = { heal: "#4da88a", delayAll: "#7a3fa0", waneAll: "#9a6fc0", hitAll: "#e85d1f", ward: "#2e5f8a", energy: "#f2c41c", gold: "#e8b64c", strength: "#3a8a44", draw: "#8a5a24" };
export function tonicMark(tonic, size = 22) {
  return mark("flask", size, TONIC_HUE[Object.keys(tonic.effect)[0]] || "#2ea8c4");
}
const ROOM_MARK = { fight: "swords", elite: "crown", hearth: "flame", shop: "coin", event: "quest", chest: "chest" };
export function roomIcon(type, size = 20) {
  return type === "boss"
    ? `<svg width="${size}" height="${size}" viewBox="-22 -22 44 44" style="vertical-align:-4px">${bossMark(0, 0)}</svg>`
    : mark(ROOM_MARK[type] || "swords", size);
}
