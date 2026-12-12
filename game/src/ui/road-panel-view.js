import { roomIcon } from "../art/room-icons.js";
export function roadPanel(run) {
  const blocks = run.map.map((floorMap, index) => {
    const strip = run.path.slice(index * 16, index * 16 + 16)
      .map((kind) => roomIcon(kind, 17)).join("");
    const tag = run.bossesBeaten.includes(floorMap.boss.id)
      ? '<span class="beaten-tag">BEATEN</span>' : "";
    return `<div class="road-floor"><span class="road-rooms">16 ROOMS</span>
    <div class="road-name">FLOOR ${floorMap.floor} · ${floorMap.short}</div>
    <div class="road-icons-line">${strip || "·"}</div>
    <div>${floorMap.boss.name}${tag}</div></div>`;
  }).join("");
  return `<div class="ledger-panel paper"><h3>THE ROAD · 48 ROOMS</h3>${blocks}</div>`;
}
