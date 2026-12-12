import { mark, roomIcon } from "../art/room-icons.js";
export function roadAheadPanel(run) {
  const floorMap = run.map[run.floor - 1];
  const upcoming = [];
  const distance = { boss: null, hearth: null, shop: null, event: null };
  for (let col = run.col + 1; col < 16; col++) {
    const types = floorMap.columns[col].map((node) => node.type);
    upcoming.push(types.includes("boss") ? "boss"
      : types.includes("hearth") && col === 14 ? "hearth" : types[0]);
    for (const kind of Object.keys(distance)) {
      if (types.includes(kind) && distance[kind] === null) {
        distance[kind] = col - run.col;
      }
    }
  }
  const icons = upcoming.slice(0, 8).map((t) => roomIcon(t, 19)).join("");
  const routes = run.col + 1 < 16 ? floorMap.columns[run.col + 1].length : 0;
  return `<div class="road-ahead dark-panel">
<div class=road-title>MAP: ROAD AHEAD</div>
<div class=road-icons>${icons}</div>
<div class=boss-line style="font-size:12.5px;white-space:nowrap">${roomIcon("boss", 16)} BOSS IN ${distance.boss ?? 0}: ${floorMap.boss.name}</div>
<div class=boss-line style="color:var(--cream);white-space:nowrap">${mark("flame", 15)} HEARTH IN ${distance.hearth ?? "—"} · ${routes} ROUTES</div>
<div class=boss-line style="color:var(--sky);font-size:12px;white-space:nowrap">${roomIcon("shop", 14)} PEDLAR IN ${distance.shop ?? "—"} · ${roomIcon("event", 14)} EVENT IN ${distance.event ?? "—"}</div>
</div>`;
}
