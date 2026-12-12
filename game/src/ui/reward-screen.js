// Reward screen: add 1 of 3 to your deck, or skip for gold.
import { nightBackdrop } from "../art/night-backdrop.js";
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { CHARM_BY_ID } from "../depth/catalogue-of-96-charms.js";
import { TONIC_BY_ID } from "../depth/catalogue-of-24-tonics.js";
import { planLabel } from "../engine/reward-choices.js";
import { cardView } from "./card-view.js";
import { deckPanelView } from "./deck-panel-view.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function rewardScreen(run) {
  const reward = run.reward;
  const cells = reward.cards.map((id, i) => {
    const card = cardById(id);
    return `<div class="choice-cell">
      <button type="button" data-action="reward-card" data-index="${i}"
        style="background:none;border:none;cursor:pointer;padding:0">${cardView(card, { large: true })}</button>
      <div class="plan-label">${planLabel(run, card)}</div>
    </div>`;
  }).join("");
  const extras = [
    reward.gold ? `+${reward.gold} GOLD` : "",
    reward.charm ? `CHARM: ${CHARM_BY_ID.get(reward.charm).icon} ${CHARM_BY_ID.get(reward.charm).name}` : "",
    reward.tonic ? `TONIC: ${TONIC_BY_ID.get(reward.tonic).icon} ${TONIC_BY_ID.get(reward.tonic).name}` : "",
  ].filter(Boolean).join(" · ");
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="choice-heading">
      <div class="big-title">ADD 1 OF 3 TO YOUR DECK</div>
      <div class="choice-sub">ROOM ${run.room} of 48${extras ? ` · ${extras}` : ""}</div>
    </div>
    ${deckPanelView(run)}
    <div class="choice-row">${cells}</div>
    <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;z-index:12">
      <button type="button" class="skip-button" data-action="reward-skip">SKIP · +15 GOLD</button>
    </div>
    ${catalogueFooterView()}
  </div>`;
}
