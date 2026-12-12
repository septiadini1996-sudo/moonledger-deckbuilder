import { mark } from "../art/room-icons.js";
import { roadPanel } from "./road-panel-view.js";
import { bossesPanel } from "./bosses-panel-view.js";
import { numbersPanel } from "./numbers-panel-view.js";
import { nightBackdrop } from "../art/night-backdrop.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";
export function wonScreen(run) {
  const meta = `${run.keeper.name} · RUN ${run.runNumber} · SEED ${run.seedCode} · ECLIPSE ${run.eclipse} · ${mark("coin", 17)} ${run.gold} GOLD LEFT`;
  return `<div class="theatre">
    ${nightBackdrop(9)}
    <div class="won-heading">
      <div class="big-title">RUN WON</div>
      <div class="won-sub">THE MOON IS BALANCED</div>
      <div class="won-meta">${meta}</div>
    </div>
    <div class="ledger-row">${roadPanel(run)}${numbersPanel(run)}${bossesPanel(run)}</div>
    <button type="button" class="new-run-button" data-action="menu"><kbd>N</kbd> NEW RUN</button>
    ${catalogueFooterView()}
  </div>`;
}
