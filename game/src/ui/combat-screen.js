// Combat screen: playfield wins the frame, panels stay at the edges.
import { nightBackdrop } from "../art/night-backdrop.js";
import { planBannerText } from "../engine/plan-banner.js";
import { combatTopLeft } from "./combat-top-left.js";
import { roadAheadPanel } from "./road-ahead-panel.js";
import { phaseTrackView } from "./phase-track-view.js";
import { heroStandView } from "./hero-stand-view.js";
import { enemyStandView } from "./enemy-stand-view.js";
import { playingCardView } from "./playing-card-view.js";
import { combatBottomBar } from "./combat-bottom-bar.js";
import { catalogueFooterView } from "./catalogue-footer-view.js";
import { floatersView } from "./floaters-view.js";

export function combatScreen(run, ui) {
  const enemies = run.combat.enemies;
  const positions = enemies.length === 1 ? [690] :
    enemies.length === 2 ? [572, 764] : [492, 654, 816];
  const stands = enemies.map((enemy, i) =>
    enemyStandView(run, enemy, i, ui.target === i, positions[i] ?? 500 + i * 168)
  ).join("");
  const banner = planBannerText(run).replace("PLAN:", "<b>PLAN:</b>");
  return `<div class="theatre">
    ${nightBackdrop(run.room)}
    <div class="wall-panels"></div>
    <div class="floorboards"></div>
    ${combatTopLeft(run)}
    <div class="stakes-line">Every card you play turns the moon.<br>Enemies strike on their phase.</div>
    ${phaseTrackView(run)}
    ${roadAheadPanel(run)}
    <div class="plan-banner">${banner}</div>
    <div class="arena">${heroStandView(run)}${stands}</div>
    ${playingCardView(run)}
    ${floatersView(run)}
    ${combatBottomBar(run, ui.selected)}
    ${catalogueFooterView()}
  </div>`;
}
