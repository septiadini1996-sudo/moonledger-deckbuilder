// App state: menu choices, the live run, and the current screen.
import { newRun } from "../engine/run-state.js";
import { loadLedger, recordRun, recordWin } from "../core/save-the-ledger.js";
import { menuScreen } from "./menu-screen.js";
import { mapScreen } from "./map-screen.js";
import { combatScreen } from "./combat-screen.js";
import { rewardScreen } from "./reward-screen.js";
import { shopScreen } from "./shop-screen.js";
import { eventScreen } from "./event-screen.js";
import { hearthScreen } from "./hearth-screen.js";
import { wonScreen } from "./won-screen.js";
import { lostScreen } from "./lost-screen.js";

export const app = {
  ui: { keeperId: "night-keeper", eclipse: 0, selected: -1, target: 0 },
  run: null,
  ledger: loadLedger(),
  recorded: false,
};

export function startRun(seed) {
  app.run = newRun({
    keeperId: app.ui.keeperId,
    eclipse: app.ui.eclipse,
    seed: seed || `RUN-${Date.now() % 100000}`,
    runNumber: (app.ledger.runs || 0) + 1,
  });
  app.ui.selected = -1;
  app.ui.target = 0;
  app.recorded = false;
  recordRun(app.run.seedCode);
  app.ledger = loadLedger();
}

export function renderApp(stage) {
  const run = app.run;
  if (!run) {
    stage.innerHTML = menuScreen(app.ui, app.ledger);
    return;
  }
  if (run.over && !app.recorded) {
    app.recorded = true;
    if (run.won) recordWin(run.eclipse);
    app.ledger = loadLedger();
  }
  stage.innerHTML =
    run.screen === "map" ? mapScreen(run) :
    run.screen === "combat" ? combatScreen(run, app.ui) :
    run.screen === "reward" ? rewardScreen(run) :
    run.screen === "shop" ? shopScreen(run) :
    run.screen === "event" ? eventScreen(run) :
    run.screen === "hearth" ? hearthScreen(run) :
    run.screen === "won" ? wonScreen(run) :
    lostScreen(run);
}
