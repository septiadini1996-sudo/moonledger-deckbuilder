// Deck panel: composition by family, the plan you are building.
import { cardById } from "../depth/catalogue-of-240-cards.js";

export function deckPanelView(run) {
  const mix = {};
  for (const id of run.deck) {
    const family = cardById(id).family;
    mix[family] = (mix[family] || 0) + 1;
  }
  const lines = Object.entries(mix)
    .sort((a, b) => b[1] - a[1])
    .map(([family, n]) => `<div class="mix-line">${family} × ${n}</div>`)
    .join("");
  const top = Object.entries(mix).sort((a, b) => b[1] - a[1])[0];
  return `<div class="deck-panel paper">
    <h3>YOUR DECK</h3>
    <div class="deck-count">${run.deck.length} cards</div>
    ${lines}
    <div class="mix-line" style="margin-top:8px"><b>PLAN:</b> ${top ? top[0] : "—"}</div>
    <div class="mix-line">🪙 ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
    <div class="mix-line">Charms ${run.charms.length} · Tonics ${run.tonics.length}</div>
  </div>`;
}
