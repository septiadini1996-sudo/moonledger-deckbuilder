// Card view: cream paper, cost circle, giant number, one-line effect.
import { esc } from "../core/small-helpers.js";

export function cardView(card, { playable = true, index = -1, large = false } = {}) {
  const tag = index >= 0 ? "button" : "div";
  const attrs = index >= 0
    ? `type="button" data-action="play" data-index="${index}" ${playable ? "" : "disabled"}`
    : "";
  return `<${tag} class="card rarity-${card.rarity}${large ? " large" : ""}${playable ? "" : " unaffordable"}"
    ${attrs} aria-label="${esc(card.name)}, cost ${card.cost}, ${esc(card.text)}">
    <span class="cost">${card.cost}</span>
    <span class="phase-pip" title="Playing turns the moon">◐</span>
    <span class="card-name">${esc(card.name)}</span>
    <span class="art-window" style="background:linear-gradient(160deg, ${card.hue}, #0d2b3a)">
      <span class="glyph">${card.glyph}</span>
      <span class="amount">${card.amount}</span>
    </span>
    <span class="card-text">${esc(card.text)}</span>
    ${card.quick ? '<span class="quick-tag">QUICK</span>' : ""}
    <span class="card-family">${card.family}</span>
  </${tag}>`;
}
