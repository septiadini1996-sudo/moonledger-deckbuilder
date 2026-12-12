import { roomIcon, bossMark, mark, ROOM_NAMES } from "../art/room-icons.js";
import { reachableNodes } from "../engine/reachable-nodes.js";
export function mapSheetView(run) {
  const map = run.map[run.floor - 1];
  const reach = new Set(reachableNodes(run).map((n) => `${n.col}-${n.row}`));
  const x = (c) => 34 + (c / 15) * 650, y = (r) => 70 + r * 110;
  let paths = "", nodes = "";
  for (let c = 0; c < 15; c++) for (const a of map.columns[c])
    for (const b of map.columns[c + 1]) if (Math.abs(a.row - b.row) <= 1) {
      const w = a.chosen && b.chosen;
      paths += `<line x1="${x(a.col)}" y1="${y(a.row)}" x2="${x(b.col)}" y2="${y(b.row)}" stroke="${w ? "#b8402e" : "#8a7a5a"}" stroke-width="${w ? 5 : 3}" stroke-dasharray="${w ? "" : "6 6"}" opacity=".8"/>`;
    }
  for (const column of map.columns) for (const n of column) {
    const can = reach.has(`${n.col}-${n.row}`), boss = n.type === "boss";
    const here = n.col === run.col && n.row === run.row, cx = x(n.col), cy = y(n.row);
    const fill = boss ? "#2a1410" : n.chosen ? "#b8402e" : can ? "#e8b64c" : "#f9efdb";
    nodes += `<g ${can ? `data-action="room" data-col="${n.col}" data-row="${n.row}" style="cursor:pointer"` : ""}>`
      + `<circle cx="${cx}" cy="${cy}" r="${boss ? 30 : 21}" fill="${fill}" stroke="${boss || here ? "#e8b64c" : "#0e4a56"}" stroke-width="${boss ? 3.5 : here ? 5 : can ? 4 : 2.5}"/>`
      + `<circle cx="${cx}" cy="${cy}" r="${boss ? 25 : 16}" fill="none" stroke="${boss ? "#b8402e" : "#8a5a2459"}" stroke-width="1.6" stroke-dasharray="3 4"/>`
      + (boss ? bossMark(cx, cy, 1.18)
        : `<g transform="translate(${cx - 16} ${cy - 16})">${roomIcon(n.type, 32)}</g>`)
      + (here ? `<text x="${cx}" y="${cy - 34}" text-anchor="middle" font-size="14" font-weight="bold" fill="#b8402e">YOU ARE HERE</text>` : "")
      + `</g>`;
  }
  const legend = ["fight", "elite", "hearth", "shop", "event", "chest", "boss"]
    .map((t) => `<span>${roomIcon(t)} ${ROOM_NAMES[t]}</span>`).join("");
  return `<div class="map-sheet paper">
  <div class="sheet-title">FLOOR ${run.floor} · ${map.name} · ROOM ${Math.max(1, run.room)} of 48 · ${mark("coin", 17)} ${run.gold} · HP ${run.hp}/${run.maxHp}</div>
  <svg class="map-svg" viewBox="0 0 740 380">${paths}${nodes}</svg>
  <div class="map-legend">${legend}</div></div>`;
}
