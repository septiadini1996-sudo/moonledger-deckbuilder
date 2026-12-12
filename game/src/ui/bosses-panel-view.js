// Bosses panel: three figures beaten, deck and charms below.
import { figureFor } from "../art/figure-registry.js";
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";

export function bossesPanel(run) {
  const bosses = run.map.map((floorMap) => {
    const boss = floorMap.boss;
    const beaten = run.bossesBeaten.includes(boss.id);
    return `<div class="boss-cell">
      <div style="width:70px;margin:0 auto">${figureFor(boss.art, boss.hue, { boss: true, label: boss.name })}</div>
      <div class="boss-name">${boss.name}</div>
      ${beaten ? '<span class="beaten-tag">BEATEN</span>' : ""}
    </div>`;
  }).join("");
  const deck = run.deck.map((id) => {
    const card = cardById(id);
    return `<span class="mini-card" title="${card.name}">${card.glyph}<b>${card.amount}</b></span>`;
  }).join("");
  const charms = run.charms.map((id) => CHARM_BY_ID.get(id).icon).join(" ");
  return `<div class="ledger-panel paper"><h3>THE BOSSES</h3>
    <div class="boss-row">${bosses}</div>
    <h3 style="margin-top:12px">DECK OF ${run.deck.length} · ${run.charms.length} CHARMS</h3>
    <div class="deck-grid">${deck}</div>
    <div style="font-size:19px;margin-top:8px">${charms}</div>
  </div>`;
}
