import { figureFor } from "../art/figure-registry.js";
import { incomingTotal } from "../engine/plan-banner.js";
import { mark } from "../art/room-icons.js";

export function heroStandView(run) {
  const combat = run.combat;
  const pct = Math.max(0, Math.round((run.hp / run.maxHp) * 100));
  const incoming = incomingTotal(run);
  return `<div class="hero-stand">
      <div class="figure">${figureFor(run.keeper.art, null, { label: run.keeper.name })}</div>
    </div>
    <div class="hero-hud">
      <div class="name-plate">${run.keeper.name}</div>
      <div class="hp-bar"><div class="hp-fill" style="width:${pct}%;background:linear-gradient(90deg,#2e7d6b,#4da88a)"></div>
        <div class="hp-text">${run.hp}/${run.maxHp}</div></div>
      <div class="ward-line">${mark("shield", 17)} WARD ${combat.ward}${combat.strength ? ` · ${mark("swords", 16)} +${combat.strength}` : ""}</div>
      <div>${incoming > 0 ? `<span class="intent-chip">${mark("swords", 15)} ${incoming} INCOMING</span>` : "THE MOON IS QUIET"}</div>
    </div>`;
}
