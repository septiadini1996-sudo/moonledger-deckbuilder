// Deck panel: composition by family, the plan you are building.
import { cardById } from "../depth/catalogue-of-240-cards.js";
export function deckPanelView(run) {
  const mix = {};
  for (const id of run.deck) {
    const family = cardById(id).family;
    mix[family] = (mix[family] || 0) + 1;
  }
  const sorted = Object.entries(mix).sort((a, b) => b[1] - a[1]);
  const lines = sorted.map(([f, n]) => `<div class="mix-line">${f} × ${n}</div>`).join("");
  return `<div class="deck-panel paper"><h3>YOUR DECK</h3>
  <div class="deck-count">${run.deck.length} cards</div>${lines}
  <div class="mix-line" style="margin-top:8px"><b>PLAN:</b> ${sorted[0]?.[0] ?? "—"}</div>
  <div class="mix-line">🪙 ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
  <div class="mix-line">Charms ${run.charms.length} · Tonics ${run.tonics.length}</div></div>`;
}
