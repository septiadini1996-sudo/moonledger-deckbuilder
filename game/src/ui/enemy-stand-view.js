// Enemy stand: big figure, name plate, scheduled intent, HP bar.
import { esc } from "../core/small-helpers.js";
import { figureFor } from "../art/figure-registry.js";
import { intentLabel, intentClass } from "../engine/enemy-intents.js";

export function enemyStandView(run, enemy, index, targeted, leftPx = 0) {
  const pct = Math.max(0, Math.round((enemy.hp / enemy.maxHp) * 100));
  const ticks = Math.max(0, 6 - run.combat.phase);
  const wane = enemy.wane > 0
    ? `<div class="wane-line">🌒 WANE ${enemy.wane} x ${ticks} phases = ${enemy.wane * ticks}</div>`
    : "";
  const ward = enemy.ward > 0 ? ` · 🛡${enemy.ward}` : "";
  return `<button type="button" class="enemy-stand${enemy.dead ? " dead" : ""}${targeted ? " targeted" : ""}"
    style="left:${leftPx}px;background:none;border:none;color:inherit;font:inherit;cursor:pointer${enemy.dead ? ";opacity:.35;filter:grayscale(1)" : ""}"
    data-action="target" data-index="${index}" ${enemy.dead ? "disabled" : ""}
    aria-label="${esc(enemy.name)}, ${enemy.hp} of ${enemy.maxHp} HP, ${esc(intentLabel(enemy))}">
    <span class="intent-chip ${intentClass(enemy)}">${enemy.dead ? "FELLED" : esc(intentLabel(enemy))}</span>
    <div class="figure">${figureFor(enemy.art, enemy.hue, { boss: enemy.isBoss, label: enemy.name })}</div>
    <div class="name-plate">${esc(enemy.name)}<span class="role-tag">${esc(enemy.role)}</span></div>
    <div class="hp-bar"><div class="hp-fill" style="width:${pct}%"></div>
      <div class="hp-text">${enemy.hp}/${enemy.maxHp}${ward}</div></div>
    ${wane}
  </button>`;
}
