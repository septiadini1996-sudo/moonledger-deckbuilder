// Road panel: three floors walked, three bosses named.
import { roomIcon } from "../art/room-icons.js";

export function roadPanel(run) {
  const floors = run.map.map((floorMap, i) => {
    const icons = run.path.slice(i * 16, i * 16 + 16).map(roomIcon).join(" ");
    const beaten = run.bossesBeaten.includes(floorMap.boss.id);
    return `<div class="road-floor">
      <span class="road-rooms">16 ROOMS</span>
      <div class="road-name">FLOOR ${floorMap.floor} · ${floorMap.short}</div>
      <div class="road-icons-line">${icons || "·"}</div>
      <div>${floorMap.boss.name}${beaten ? '<span class="beaten-tag">BEATEN</span>' : ""}</div>
    </div>`;
  }).join("");
  return `<div class="ledger-panel paper"><h3>THE ROAD</h3>${floors}</div>`;
}
