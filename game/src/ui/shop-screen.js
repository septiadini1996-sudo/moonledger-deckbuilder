import { nightBackdrop } from "../art/night-backdrop.js";
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";
import { TONIC_BY_ID } from "../depth/catalogue-of-24-tonics.js";
import { cardView, charmMark } from "./card-view.js";
import { COIN, tonicMark } from "../art/room-icons.js";
import { deckPanelView } from "./deck-panel-view.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";
export function shopScreen(run) {
  const shop = run.shop, dis = (p) => run.gold < p ? "disabled" : "";
  const cells = shop.cards.map((item,i) => `<div class="choice-cell">
  <button type="button" data-action="shop-card" data-index="${i}" style="background:none;border:none;cursor:pointer;padding:0" ${dis(item.price)}>${cardView(cardById(item.id),{large:true,playable:run.gold>=item.price})}</button>
  <div class="price-tag">${COIN} ${item.price}</div></div>`).join("");
  const charm = shop.charm ? CHARM_BY_ID.get(shop.charm.id) : null;
  const tonic = TONIC_BY_ID.get(shop.tonic.id);
  return `<div class="theatre">${nightBackdrop(run.room)}
  <div class="choice-heading"><div class="big-title">THE PEDLAR</div>
  <div class="choice-sub">ROOM ${run.room} of 48 · YOU CARRY ${COIN} ${run.gold}</div></div>
  ${deckPanelView(run)}<div class="choice-row">${cells}</div>
  <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;z-index:12">
  ${charm ? `<button type="button" class="plain-button" data-action="shop-charm" ${dis(shop.charm.price)}>${charmMark(charm, 19)} ${charm.name} · ${charm.text} · ${COIN} ${shop.charm.price}</button>` : ""}
  <button type="button" class="plain-button" data-action="shop-tonic" ${dis(shop.tonic.price)}>${tonicMark(tonic, 19)} ${tonic.name} · ${COIN} ${shop.tonic.price}</button>
  <button type="button" class="skip-button" data-action="leave">LEAVE</button></div>
  ${catalogueFooterView()}</div>`;
}
