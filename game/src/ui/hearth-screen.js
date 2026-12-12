// Hearth screen: rest, or moonlit a card by the fire.
import { nightBackdrop } from "../art/night-backdrop.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function hearthScreen(run) {
  const healAmount = Math.round(run.maxHp * 0.35);
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="choice-heading">
      <div class="big-title">🔥 THE HEARTH</div>
      <div class="choice-sub">ROOM ${run.room} of 48 · HP ${run.hp}/${run.maxHp}</div>
    </div>
    <div class="event-panel paper">
      <p>The fire is small and the moon, for once, waits outside.</p>
      <button type="button" class="event-choice" data-action="hearth-heal">Rest: heal ${healAmount}</button>
      <button type="button" class="event-choice" data-action="hearth-upgrade">Moonlit a card: upgrade one at random</button>
    </div>
    ${catalogueFooterView()}
  </div>`;
}
