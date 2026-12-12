import { burstBadge } from "../art/phase-moons.js";
const TONE_FOR = { eclipse: "wane", wane: "wane", heal: "ward", ward: "ward" };
export function floatersView(run) {
  const count = run.combat.enemies.length;
  const spots = count < 2 ? [690] : count < 3 ? [572, 764] : [492, 654, 816];
  return run.combat.floaters.slice(-6).map((floater) => {
    const onHero = floater.target === "hero";
    const leftPx = onHero ? 66 : (spots[floater.target] ?? 492) + 84;
    const topPx = onHero ? 240 : 260;
    const size = floater.kind === "eclipse" ? 152
      : floater.kind === "ward" ? 100 : 128;
    return `<div class="floater ${floater.kind}" style="left:${leftPx}px;top:${topPx}px">`
      + `<span class=burst-wrap>${burstBadge(size, TONE_FOR[floater.kind] || "gold")}</span>`
      + `<span class=floater-text>${floater.text}</span></div>`;
  }).join("");
}
