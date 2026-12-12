// Floor panels: three floors, sixteen rooms each, boss named.
export function floorPanelsView(run) {
  const panels = run.map.map((floorMap) => {
    const here = floorMap.floor === run.floor;
    const done = floorMap.floor < run.floor;
    const dots = floorMap.columns.map((col, i) => {
      const walked = done || (here && i <= run.col);
      return walked ? "●" : "○";
    }).join("");
    const note = done ? `Boss beaten: ${floorMap.boss.name}` :
      here ? `Boss waits: ${floorMap.boss.name}` :
      `Boss unknown: ${floorMap.boss.name}`;
    return `<div class="floor-panel dark-panel${here ? " here" : ""}">
      <span class="floor-sub">16 ROOMS</span>
      <div class="floor-name">FLOOR ${floorMap.floor}</div>
      <div class="floor-note">${floorMap.name}</div>
      <div class="floor-dots">${dots}</div>
      <div class="floor-note">${note}</div>
    </div>`;
  }).join("");
  return `<div class="floor-panels">${panels}</div>`;
}
