// Map screen: 3 floors, 48 rooms, a boss ends each floor.
import { nightBackdrop } from "../art/night-backdrop.js";
import { floorPanelsView } from "./floor-panels-view.js";
import { mapSheetView } from "./map-sheet-view.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";

export function mapScreen(run) {
  return `<div class="theatre">
    ${nightBackdrop(3)}
    <div class="map-heading">
      <div class="big-title">3 FLOORS · 48 ROOMS</div>
      <div class="choice-sub">A BOSS ENDS EACH FLOOR · CHOOSE YOUR ROAD</div>
    </div>
    ${floorPanelsView(run)}
    ${mapSheetView(run)}
    ${catalogueFooterView()}
  </div>`;
}
