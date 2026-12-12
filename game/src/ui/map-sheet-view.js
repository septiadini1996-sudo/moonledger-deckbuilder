// Map sheet: cream paper road, nodes and paths, boss at the end.
import { roomIcon, ROOM_NAMES } from "../art/room-icons.js";
import { reachableNodes } from "../engine/reachable-nodes.js";

export function mapSheetView(run) {
  const floorMap = run.map[run.floor - 1];
  const reachable = new Set(reachableNodes(run).map((n) => `${n.col}-${n.row}`));
  const W = 740;
  const H = 380;
  const x = (col) => 34 + (col / 15) * (W - 90);
  const y = (row) => 70 + row * 110;
  let paths = "";
  for (let col = 0; col < 15; col++) {
    for (const a of floorMap.columns[col]) {
      for (const b of floorMap.columns[col + 1]) {
        if (Math.abs(a.row - b.row) <= 1) {
          const walked = a.chosen && b.chosen;
          paths += `<line x1="${x(a.col)}" y1="${y(a.row)}" x2="${x(b.col)}" y2="${y(b.row)}"
            stroke="${walked ? "#b8402e" : "#8a7a5a"}" stroke-width="${walked ? 5 : 3}"
            stroke-dasharray="${walked ? "" : "6 6"}" opacity=".8"/>`;
        }
      }
    }
  }
  let nodes = "";
  for (const column of floorMap.columns) {
    for (const node of column) {
      const can = reachable.has(`${node.col}-${node.row}`);
      const here = node.col === run.col && node.row === run.row;
      const fill = node.chosen ? "#b8402e" : can ? "#e8b64c" : "#f9efdb";
      const r = node.type === "boss" ? 30 : 21;
      nodes += `<g ${can ? `data-action="room" data-col="${node.col}" data-row="${node.row}" style="cursor:pointer"` : ""}>
        <circle cx="${x(node.col)}" cy="${y(node.row)}" r="${r}" fill="${fill}"
          stroke="${here ? "#e8b64c" : "#0e4a56"}" stroke-width="${here ? 5 : can ? 4 : 2.5}"/>
        <text x="${x(node.col)}" y="${y(node.row) + 7}" text-anchor="middle" font-size="${node.type === "boss" ? 28 : 19}">${roomIcon(node.type)}</text>
        ${here ? `<text x="${x(node.col)}" y="${y(node.row) - 34}" text-anchor="middle"
          font-size="14" font-weight="bold" fill="#b8402e">YOU ARE HERE</text>` : ""}
      </g>`;
    }
  }
  const legend = ["fight", "elite", "hearth", "shop", "event", "chest", "boss"]
    .map((t) => `<span>${roomIcon(t)} ${ROOM_NAMES[t]}</span>`).join("");
  return `<div class="map-sheet paper">
    <div class="sheet-title">FLOOR ${run.floor} · ${floorMap.name} · ROOM ${Math.max(1, run.room)} of 48 · 🪙 ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
    <svg class="map-svg" viewBox="0 0 ${W} ${H}">${paths}${nodes}</svg>
    <div class="map-legend">${legend}</div>
  </div>`;
}
