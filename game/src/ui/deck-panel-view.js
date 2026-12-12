import { cardById } from "../depth/catalogue-of-240-cards.js";
import { COIN } from "../art/room-icons.js";
export function deckPanelView(run) {
  const mix = {}, plans = {};
  for (const id of run.deck) {
    const card = cardById(id);
    mix[card.family] = (mix[card.family] || 0) + 1;
    plans[card.plan] = (plans[card.plan] || 0) + 1;
  }
  const sorted = Object.entries(mix).sort((a, b) => b[1] - a[1]);
  const lines = sorted.map(([f, n]) => `<div class="mix-line">● ${f} ${n}</div>`).join("");
  const planLine = Object.entries(plans).sort((a, b) => b[1] - a[1])
    .map(([p, n]) => `${p} ${n}`).join(" · ");
  return `<div class="deck-panel paper"><h3>YOUR DECK</h3>
  <div class="deck-count">${run.deck.length} cards</div>${lines}
  <div class="mix-line" style="margin-top:8px"><b>PLANS</b><br>${planLine}</div>
  <div class="mix-line">${COIN} ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
  <div class="mix-line">Charms ${run.charms.length} · Tonics ${run.tonics.length}</div></div>`;
}
