import { COIN } from "../art/room-icons.js";
import { nightBackdrop } from "../art/night-backdrop.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";
export function eventScreen(run) {
  const { event } = run;
  const buttons = event.choices.map((choice, index) =>
    `<button type="button" class="event-choice" data-action="event-choice" data-index="${index}">${choice.label}</button>`).join("");
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="choice-heading">
      <div class="big-title">${event.title.toUpperCase()}</div>
      <div class="choice-sub">ROOM ${run.room} of 48 · ${COIN} ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
    </div>
    <div class="event-panel paper">
      <p>${event.text}</p>
      ${buttons}
      ${run.message ? `<p>${run.message}</p>` : ""}
    </div>
    ${catalogueFooterView()}
  </div>`;
}
