// Stage a shot: ?shot=cover|map|reward|won renders that jury frame.
import { app, renderApp } from "../ui/app-state.js";
import { stageCoverCombat } from "./stage-cover-combat.js";
import { stageMapRoad } from "./stage-map-road.js";
import { stageRewardChoice } from "./stage-reward-choice.js";
import { stageRunWon } from "./stage-run-won.js";

export function stageShot(shot, seed) {
  app.run =
    shot === "cover" ? stageCoverCombat() :
    shot === "map" ? stageMapRoad() :
    shot === "reward" ? stageRewardChoice() :
    shot === "won" ? stageRunWon(seed) :
    stageCoverCombat();
  app.recorded = true;
  renderApp(document.getElementById("stage"));
}
