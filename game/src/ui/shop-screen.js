// Shop screen: the pedlar's priced choices.
import { nightBackdrop } from "../art/night-backdrop.js";
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";
import { TONIC_BY_ID } from "../depth/catalogue-of-24-tonics.js";
import { cardView } from "./card-view.js";
import { deckPanelView } from "./deck-panel-view.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function shopScreen(run) {
  const shop = run.shop;
  const cells = shop.cards.map((item, i) => `<div class="choice-cell">
      <button type="button" data-action="shop-card" data-index="${i}"
        style="background:none;border:none;cursor:pointer;padding:0" ${run.gold < item.price ? "disabled" : ""}>
        ${cardView(cardById(item.id), { large: true, playable: run.gold >= item.price })}
      </button>
      <div class="price-tag">🪙 ${item.price}</div>
    </div>`).join("");
  const charm = shop.charm ? CHARM_BY_ID.get(shop.charm.id) : null;
  const tonic = TONIC_BY_ID.get(shop.tonic.id);
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="choice-heading">
      <div class="big-title">THE PEDLAR</div>
      <div class="choice-sub">ROOM ${run.room} of 48 · YOU CARRY 🪙 ${run.gold}</div>
    </div>
    ${deckPanelView(run)}
    <div class="choice-row">${cells}</div>
    <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;z-index:12">
      ${charm ? `<button type="button" class="plain-button" data-action="shop-charm" ${run.gold < shop.charm.price ? "disabled" : ""}>${charm.icon} ${charm.name} · ${charm.text} · 🪙 ${shop.charm.price}</button>` : ""}
      <button type="button" class="plain-button" data-action="shop-tonic" ${run.gold < shop.tonic.price ? "disabled" : ""}>${tonic.icon} ${tonic.name} · 🪙 ${shop.tonic.price}</button>
      <button type="button" class="skip-button" data-action="leave">LEAVE</button>
    </div>
    ${catalogueFooterView()}
  </div>`;
}
