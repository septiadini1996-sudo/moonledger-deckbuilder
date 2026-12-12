import { roomIcon } from "../art/room-icons.js";
export function floorPanelsView(run) {
  const panels = run.map.map((floorMap) => {
    const here = floorMap.floor === run.floor, done = floorMap.floor < run.floor;
    const dots = floorMap.columns.slice(0, 15).map((col, i) => done || (here && i <= run.col) ? "●" : "○").join("") + roomIcon("boss", 17);
    const note = `${done ? "Boss beaten" : here ? "Boss waits" : "Boss unknown"}: ${floorMap.boss.name}`;
    return `<div class="floor-panel dark-panel${here ? " here" : ""}">
    <span class="floor-sub">16 ROOMS</span><div class="floor-name">FLOOR ${floorMap.floor}</div>
    <div class="floor-note">${floorMap.name}</div><div class="floor-dots">${dots}</div>
    <div class="floor-note">${note}</div></div>`;
  }).join("");
  return `<div class="floor-panels">${panels}</div>`;
}
