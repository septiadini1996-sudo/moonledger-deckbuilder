// Handle action.
import { app, startRun, renderApp } from "./app-state.js";
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { enterRoom } from "../engine/enter-a-room.js";
import { leaveRoom } from "../engine/leave-a-room.js";
import { playCard, canPlay, needsTarget } from "../engine/play-a-card.js";
import { endTurn } from "../engine/end-the-turn.js";
import { combatVictory } from "../engine/combat-victory.js";
import { applyEventChoice } from "../engine/event-choices.js";
import { upgradeRandomCard } from "../engine/upgrade-a-card.js";
import { tonicSlots } from "../engine/charm-hooks.js";
import { gainCharm } from "../engine/gain-a-charm.js";
import { useTonic } from "../engine/use-a-tonic.js";
import { heal, gainGold } from "../engine/run-state.js";
import { soundCardSnap, soundPhaseTurn, soundCoin, soundWon } from "../core/sound-of-the-moon.js";
function afterCombat() {
  const run = app.run;
  if (run.combat?.over && !run.over) { combatVictory(run); soundCoin(); }
  if (run.screen === "won") soundWon();
}
function playSelected(i, target) {
  playCard(app.run, i, target); app.ui.selected = -1; soundCardSnap(); afterCombat();
}
export function handleAction(a, d, stage) {
  const run = app.run, i = Number(d.index || 0), ui = app.ui;
  if (a === "keeper") ui.keeperId = d.id;
  else if (a === "eclipse-up") ui.eclipse = Math.min(19, ui.eclipse + 1);
  else if (a === "eclipse-down") ui.eclipse = Math.max(0, ui.eclipse - 1);
  else if (a === "start") startRun();
  else if (a === "menu") app.run = null;
  else if (!run) return;
  else if (a === "room") {
    const node = run.map[run.floor - 1].columns[Number(d.col)]
      .find((n) => n.row === Number(d.row));
    run.message = ""; enterRoom(run, node); ui.selected = -1; ui.target = 0;
  } else if (a === "play") {
    const card = cardById(run.combat.hand[i]);
    if (!canPlay(run, card)) return;
    if (needsTarget(card) && ui.selected !== i) ui.selected = i;
    else { playSelected(i, ui.target); soundPhaseTurn(); }
  } else if (a === "target") {
    ui.target = i;
    if (ui.selected >= 0) playSelected(ui.selected, i);
  } else if (a === "end-turn") {
    endTurn(run); ui.selected = -1; soundPhaseTurn(); afterCombat();
  } else if (a === "tonic") { useTonic(run, i); afterCombat(); }
  else if (a === "reward-card" || a === "reward-skip") {
    if (run.reward.charm) gainCharm(run, run.reward.charm);
    if (run.reward.tonic && run.tonics.length < tonicSlots(run)) run.tonics.push(run.reward.tonic);
    if (a === "reward-card") run.deck.push(run.reward.cards[i]);
    else gainGold(run, 15);
    leaveRoom(run);
  } else if (a === "shop-card") {
    const item = run.shop.cards[i];
    if (run.gold >= item.price) {
      run.gold -= item.price; run.deck.push(item.id);
      run.shop.cards.splice(i, 1); soundCoin();
    }
  } else if (a === "shop-charm" && run.gold >= run.shop.charm.price) {
    run.gold -= run.shop.charm.price; gainCharm(run, run.shop.charm.id); run.shop.charm = null;
  } else if (a === "shop-tonic" && run.gold >= run.shop.tonic.price &&
      run.tonics.length < tonicSlots(run)) {
    run.gold -= run.shop.tonic.price; run.tonics.push(run.shop.tonic.id);
  } else if (a === "event-choice") {
    run.message = applyEventChoice(run, i);
    if (!run.over) leaveRoom(run);
  } else if (a === "hearth-heal") { heal(run, Math.round(run.maxHp * .35)); leaveRoom(run); }
  else if (a === "hearth-upgrade") { upgradeRandomCard(run); leaveRoom(run); }
  else if (a === "leave") leaveRoom(run);
  renderApp(stage);
}
