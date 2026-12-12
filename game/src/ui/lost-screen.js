// Lost screen: the ledger closes early, honestly.
import { nightBackdrop } from "../art/night-backdrop.js";
import { roadPanel } from "./road-panel-view.js";
import { numbersPanel } from "./numbers-panel-view.js";
import { bossesPanel } from "./bosses-panel-view.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function lostScreen(run) {
  return `<div class="theatre">
    ${nightBackdrop(4)}
    <div class="won-heading">
      <div class="big-title">THE MOON KEEPS THE LEDGER</div>
      <div class="won-sub">ROOM ${run.room} of 48 · FLOOR ${run.floor} · THE PHASES TURN WITHOUT YOU</div>
      <div class="won-meta">${run.keeper.name} · ECLIPSE ${run.eclipse} · SEED ${run.seedCode}</div>
    </div>
    <div class="ledger-row">${roadPanel(run)}${numbersPanel(run)}${bossesPanel(run)}</div>
    <button type="button" class="new-run-button" data-action="menu">NEW RUN</button>
    ${catalogueFooterView()}
  </div>`;
}
