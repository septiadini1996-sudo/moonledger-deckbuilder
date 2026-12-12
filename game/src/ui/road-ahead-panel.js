// Road ahead panel: the next rooms, boss and hearth distances.
import { roomIcon } from "../art/room-icons.js";

export function roadAheadPanel(run) {
  const floorMap = run.map[run.floor - 1];
  const upcoming = [];
  let bossIn = null;
  let hearthIn = null;
  for (let col = run.col + 1; col < 16; col++) {
    const types = floorMap.columns[col].map((n) => n.type);
    upcoming.push(types.includes("boss") ? "boss" :
      types.includes("hearth") && col === 14 ? "hearth" : types[0]);
    if (types.includes("boss") && bossIn === null) bossIn = col - run.col;
    if (types.includes("hearth") && hearthIn === null) hearthIn = col - run.col;
  }
  const icons = upcoming.slice(0, 8).map(roomIcon).join(" ");
  const routes = run.col + 1 < 16 ? floorMap.columns[run.col + 1].length : 0;
  return `<div class="road-ahead dark-panel">
    <div class="road-title">MAP: ROAD AHEAD</div>
    <div class="road-icons">${icons}</div>
    <div class="boss-line">🌕 BOSS IN ${bossIn ?? 0} ROOMS</div>
    <div class="boss-line" style="color:var(--cream)">🔥 HEARTH IN ${hearthIn ?? "—"} · ${routes} ROUTES</div>
  </div>`;
}
