// Start the game: bind clicks and keys, render, fit the stage.
import { app, renderApp } from "../ui/app-state.js";
import { handleAction } from "../ui/handle-action.js";
import { bindKeyboard } from "../ui/keyboard-input.js";
import { fitStage, watchStageSize } from "./stage-scaling.js";
import { stageShot } from "../shots/stage-a-shot.js";

const stage = document.getElementById("stage");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

if (shot) {
  stageShot(shot, params.get("seed") || "MOON");
} else {
  stage.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    handleAction(target.dataset.action, target.dataset, stage);
    fitStage(stage);
  });
  bindKeyboard(stage);
  renderApp(stage);
}
fitStage(stage);
watchStageSize(stage);
export { app };
