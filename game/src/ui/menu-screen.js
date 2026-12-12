// Main menu: title, stakes, three keepers, eclipse picker.
import { nightBackdrop } from "../art/night-backdrop.js";
import { figureFor } from "../art/figure-registry.js";
import { KEEPERS } from "../depth/keepers-three-of-them.js";
import { ECLIPSES } from "../depth/eclipses-twenty-deep.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";
export function menuScreen(ui, ledger) {
  const keepers = KEEPERS.map((k) => `<button type="button" class="keeper-card paper${ui.keeperId === k.id ? " chosen" : ""}" data-action="keeper" data-id="${k.id}">
  <div style="width:82px;margin:0 auto">${figureFor(k.art, null, { label: k.name })}</div>
  <h3>${k.name}</h3><div class="keeper-role">${k.role}</div><p>${k.blurb}</p>
  <div class="keeper-stats">HP ${k.hp} · ENERGY ${k.energy} · 🪙 ${k.gold} · DECK ${k.deck.length}</div></button>`).join("");
  return `<div class="theatre">${nightBackdrop(1)}<div class="menu-moon"></div>
  <div class="menu-title"><div class="big-title">MOONLEDGER</div>
  <div class="menu-stakes">Every card you play turns the moon.<br>Enemies strike on their phase.</div>
  <div class="how-to" style="margin-top:8px">Click a card, then a target. Delay strikes past PHASE 6 and they never land.<br>
  Keys 1-9 play cards · E ends the turn · M opens the map.${ledger ? ` · Runs ${ledger.runs} · Wins ${ledger.wins}` : ""}</div></div>
  <div class="keeper-row">${keepers}</div>
  <div class="menu-controls"><div class="eclipse-picker">ECLIPSE
  <button type="button" data-action="eclipse-down" aria-label="Lower eclipse">−</button><b>${ui.eclipse}</b>
  <button type="button" data-action="eclipse-up" aria-label="Raise eclipse">+</button>
  <span style="font-weight:400">${ECLIPSES[ui.eclipse].text}</span></div>
  <button type="button" class="start-run" data-action="start">START RUN</button></div>
  ${catalogueFooterView()}</div>`;
}
