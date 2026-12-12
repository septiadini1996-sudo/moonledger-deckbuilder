import { esc } from "../core/small-helpers.js";
const ICONS = {
EMBER:`<path d="M24 3c3 8 12 12 12 22a12 12 0 1 1-24 0c0-6 4-9 6-14 1 3 3 5 5 6-1-5 0-10 1-14z" fill="#e85d1f"/><path d="M24 14c2 5 7 8 7 14a7 7 0 1 1-14 0c0-4 3-6 4-10 1 2 2 3 3 4v-8z" fill="#ff9a3c"/><path d="M24 24c1 3 4 4 4 8a4 4 0 1 1-8 0c0-3 3-5 4-8z" fill="#ffe9a8"/><circle cx="12" cy="40" r="2" fill="#ffb35c"/><circle cx="37" cy="38" r="1.6" fill="#ff7a2a"/>`,
WARDEN:`<path d="M24 3l15 5v14c0 10-6 17-15 22C15 39 9 32 9 22V8z" fill="#2e5f8a"/><path d="M24 7l11 4v11c0 8-4 13-11 17C17 35 13 30 13 22V11z" fill="#7fb2d9"/><path d="M24 7v32c7-4 11-9 11-17V11z" fill="#4a7fae"/><circle cx="24" cy="22" r="6" fill="#e8c96a"/><path d="M27 17a6 6 0 1 0 3 8 7 7 0 0 1-3-8z" fill="#2e5f8a"/><circle cx="24" cy="40" r="1.6" fill="#ffe9a8"/>`,
WANE:`<path d="M34 5a19 19 0 1 0 9 27A15 15 0 0 1 34 5z" fill="#c39ae0"/><path d="M34 5a19 19 0 1 0 9 27A15 15 0 0 1 34 5z" fill="none" stroke="#7a3fa0" stroke-width="2"/><circle cx="20" cy="18" r="3.4" fill="#9a6fc0"/><circle cx="15" cy="30" r="2.4" fill="#9a6fc0"/><circle cx="24" cy="37" r="1.8" fill="#8a5cb0"/><path d="M40 8l1.4 3.6L45 13l-3.6 1.4L40 18l-1.4-3.6L35 13l3.6-1.4z" fill="#ffe9a8"/>`,
MOON:`<circle cx="24" cy="24" r="19" fill="#f2e3bc"/><circle cx="24" cy="24" r="19" fill="none" stroke="#a98f4e" stroke-width="2"/><path d="M24 5a19 19 0 0 1 0 38 15 15 0 0 0 0-38z" fill="#e0c98f"/><circle cx="17" cy="18" r="4" fill="#d9c08a"/><circle cx="30" cy="30" r="3" fill="#d9c08a"/><circle cx="15" cy="32" r="2.2" fill="#cbb279"/>`,
LEDGER:`<path d="M10 6h24a4 4 0 0 1 4 4v32H14a4 4 0 0 1-4-4z" fill="#7a4a22"/><path d="M14 10h20v28H14z" fill="#f6ead2"/><path d="M14 10c4 2 8 2 10 0v28c-2-2-6-2-10 0z" fill="#eeddba"/><path d="M17 16h14M17 21h14M17 26h10" stroke="#8a6a3a" stroke-width="2" stroke-linecap="round"/><path d="M31 10v12l-3-3-3 3V10z" fill="#c2511f"/><circle cx="24" cy="35" r="3" fill="#e8c96a"/>`,
THORN:`<path d="M38 6C24 8 12 18 10 34c-1 5 1 8 1 8s2-14 12-24C15 30 12 40 12 44c14 0 26-12 27-28 0-6-1-10-1-10z" fill="#3a8a44"/><path d="M38 6C28 14 18 28 13 42" fill="none" stroke="#cde8b8" stroke-width="2.4"/><path d="M27 18l8-2M21 27l9-1M16 35h8" stroke="#2e6e34" stroke-width="2"/><path d="M12 44l-3 2" stroke="#7a5a33" stroke-width="2.4" stroke-linecap="round"/>`,
TIDE:`<path d="M4 30c6-8 12-8 18 0s12 8 22 0v12H4z" fill="#0e7d96"/><path d="M4 22c6-8 12-8 18 0s12 8 22 0v8c-10 8-16 8-22 0s-12-8-18 0z" fill="#2ea8c4"/><path d="M4 14c6-8 12-8 18 0s12 8 22 0v6c-10 8-16 8-22 0s-12-8-18 0z" fill="#6fd4e8"/><circle cx="14" cy="8" r="2" fill="#d8f4fa"/><circle cx="30" cy="5" r="1.6" fill="#d8f4fa"/>`,
TEMPO:`<path d="M28 3L10 28h11l-4 17L38 18H26z" fill="#f2c41c"/><path d="M28 3L10 28h11l-2 9L32 18h-6z" fill="#ffe066"/><path d="M28 3l-2 15h12L17 45l4-17H10z" fill="none" stroke="#a8761c" stroke-width="2" stroke-linejoin="round"/><path d="M4 14h9M2 22h8M6 30h7" stroke="#ffe9a8" stroke-width="2.6" stroke-linecap="round"/>`,
};
export function cardIcon(family, size = 40) {
  return `<svg class="card-icon" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${ICONS[family] || ICONS.MOON}</svg>`;
}
export function cardView(card, { playable = true, index = -1, large = false } = {}) {
  const tag = index >= 0 ? "button" : "div";
  const attrs = index >= 0 ? `type="button" data-action="play" data-index="${index}" ${playable ? "" : "disabled"}` : "";
  return `<${tag} class="card fam-${card.family.toLowerCase()} rarity-${card.rarity}${large ? " large" : ""}${playable ? "" : " unaffordable"}" ${attrs}
  aria-label="${esc(card.name)}, cost ${card.cost}, ${esc(card.text)}">
  <span class="cost c${Math.min(card.cost, 4)}">${card.cost}</span><span class="phase-pip" title="Playing turns the moon">◐</span><span class="gem" title="${card.rarity}"></span>
  <span class="card-name">${esc(card.name)}</span>
  <span class="art-window">
  <span class="glyph">${cardIcon(card.family)}</span><span class="amount">${card.amount}</span></span>
  <span class="card-text">${esc(card.text)}</span>
  ${card.quick ? '<span class="quick-tag">QUICK</span>' : ""}
  <span class="card-family">${card.family}</span></${tag}>`;
}
