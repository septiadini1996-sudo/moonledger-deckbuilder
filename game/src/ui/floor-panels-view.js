import { roomIcon } from "../art/room-icons.js";
import { figureFor } from "../art/figure-registry.js";
export function floorPanelsView(run) {
  const panels = run.map.map((floorMap) => {
    const here = floorMap.floor === run.floor, done = floorMap.floor < run.floor;
    const dots = floorMap.columns.slice(0, 15).map((col, i) => done || (here && i <= run.col) ? "●" : "○").join("") + roomIcon("boss", 17);
    const status = done ? "BEATEN" : here ? "YOU ARE HERE" : "AHEAD";
    return `<div class="floor-panel dark-panel${here ? " here" : ""}">
    <div class="floor-boss">${figureFor(floorMap.boss.art, floorMap.boss.hue, { boss: true, label: floorMap.boss.name })}</div>
    <span class="floor-sub">16 ROOMS</span><div class="floor-name">FLOOR ${floorMap.floor}</div>
    <div class="floor-note">${floorMap.name}</div><div class="floor-dots">${dots}</div>
    <div class="floor-note"><b>${status}</b> · BOSS: ${floorMap.boss.name}</div></div>`;
  }).join("");
  return `<div class="floor-panels">${panels}</div>`;
}
