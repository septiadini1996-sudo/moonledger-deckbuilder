import { TONIC_BY_ID } from "../depth/catalogue-of-24-tonics.js";
import { FLOORS } from "../depth/floors-three-of-them.js";
import { mark, tonicMark } from "../art/room-icons.js";

export function combatTopLeft(run) {
  const tonics = run.tonics.map((id, i) => {
    const tonic = TONIC_BY_ID.get(id);
    return `<button type="button" class="tonic-slot" data-action="tonic" data-index="${i}"
      title="${tonic.name}: ${tonic.text}" aria-label="Use ${tonic.name}: ${tonic.text}">${tonicMark(tonic, 26)}</button>`;
  }).join("");
  return `<div class="combat-top-left">
    <div class="game-name">MOONLEDGER</div>
    <div class="room-line">ROOM ${run.room} of 48 · FLOOR ${run.floor} of 3</div>
    <div class="room-line" style="font-size:12px;opacity:.85">${FLOORS[run.floor - 1].name}</div>
    <div class="tonic-row">${tonics}</div>
    <div class="gold-line">${mark("coin", 18)} ${run.gold} GOLD</div>
  </div>`;
}
