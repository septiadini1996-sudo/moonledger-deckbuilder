// Event screen: two priced choices, always.
import { nightBackdrop } from "../art/night-backdrop.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function eventScreen(run) {
  const event = run.event;
  const choices = event.choices.map((choice, i) =>
    `<button type="button" class="event-choice" data-action="event-choice" data-index="${i}">${choice.label}</button>`
  ).join("");
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="choice-heading">
      <div class="big-title">${event.title.toUpperCase()}</div>
      <div class="choice-sub">ROOM ${run.room} of 48 · 🪙 ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
    </div>
    <div class="event-panel paper">
      <p>${event.text}</p>
      ${choices}
      ${run.message ? `<p style="font-weight:700">${run.message}</p>` : ""}
    </div>
    ${catalogueFooterView()}
  </div>`;
}

