// Handle action: every click in the game, routed to the engine.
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
import { soundCardSnap, soundPhaseTurn, soundCoin, soundWon }
  from "../core/sound-of-the-moon.js";

function afterCombatMaybe() {
  const run = app.run;
  if (run.combat?.over && !run.over) { combatVictory(run); soundCoin(); }
  if (run.screen === "won") soundWon();
}

function playSelected(index, target) {
  playCard(app.run, index, target);
  app.ui.selected = -1;
  soundCardSnap();
  afterCombatMaybe();
}

export function handleAction(action, dataset, stage) {
  const run = app.run;
  const index = Number(dataset.index || 0);
  if (action === "keeper") app.ui.keeperId = dataset.id;
  else if (action === "eclipse-up") app.ui.eclipse = Math.min(19, app.ui.eclipse + 1);
  else if (action === "eclipse-down") app.ui.eclipse = Math.max(0, app.ui.eclipse - 1);
  else if (action === "start") startRun();
  else if (action === "menu") app.run = null;
  else if (!run) return;
  else if (action === "room") {
    const node = run.map[run.floor - 1].columns[Number(dataset.col)]
      .find((n) => n.row === Number(dataset.row));
    run.message = "";
    enterRoom(run, node);
    app.ui.selected = -1;
    app.ui.target = 0;
  } else if (action === "play") {
    const card = cardById(run.combat.hand[index]);
    if (!canPlay(run, card)) return;
    if (needsTarget(card) && app.ui.selected !== index) app.ui.selected = index;
    else { playSelected(index, app.ui.target); soundPhaseTurn(); }
  } else if (action === "target") {
    app.ui.target = index;
    if (app.ui.selected >= 0) playSelected(app.ui.selected, index);
  } else if (action === "end-turn") {
    endTurn(run);
    app.ui.selected = -1;
    soundPhaseTurn();
    afterCombatMaybe();
  } else if (action === "tonic") {
    useTonic(run, index);
    afterCombatMaybe();
  } else if (action === "reward-card" || action === "reward-skip") {
    if (run.reward.charm) gainCharm(run, run.reward.charm);
    if (run.reward.tonic && run.tonics.length < tonicSlots(run)) {
      run.tonics.push(run.reward.tonic);
    }
    if (action === "reward-card") run.deck.push(run.reward.cards[index]);
    else gainGold(run, 15);
    leaveRoom(run);
  } else if (action === "shop-card") {
    const item = run.shop.cards[index];
    if (run.gold >= item.price) {
      run.gold -= item.price;
      run.deck.push(item.id);
      run.shop.cards.splice(index, 1);
      soundCoin();
    }
  } else if (action === "shop-charm" && run.gold >= run.shop.charm.price) {
    run.gold -= run.shop.charm.price;
    gainCharm(run, run.shop.charm.id);
    run.shop.charm = null;
  } else if (action === "shop-tonic" && run.gold >= run.shop.tonic.price &&
      run.tonics.length < tonicSlots(run)) {
    run.gold -= run.shop.tonic.price;
    run.tonics.push(run.shop.tonic.id);
  } else if (action === "event-choice") {
    run.message = applyEventChoice(run, index);
    if (!run.over) leaveRoom(run);
  } else if (action === "hearth-heal") {
    heal(run, Math.round(run.maxHp * 0.35));
    leaveRoom(run);
  } else if (action === "hearth-upgrade") {
    upgradeRandomCard(run);
    leaveRoom(run);
  } else if (action === "leave") leaveRoom(run);
  renderApp(stage);
}
