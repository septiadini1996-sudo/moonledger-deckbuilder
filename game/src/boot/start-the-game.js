import { app, renderApp } from "../ui/app-state.js";
import { handleAction } from "../ui/handle-action.js";
import { bindKeyboard } from "../ui/keyboard-input.js";
import { fitStage, watchStageSize } from "./stage-scaling.js";
import { stageShot } from "../shots/stage-a-shot.js";

const stage = document.getElementById("stage");
const params = new URLSearchParams(location.search);
if (params.get("shot")) {
  stageShot(params.get("shot"), params.get("seed") || "MOON");
} else {
  stage.addEventListener("click", (event) => {
    const hit = event.target.closest("[data-action]");
    if (hit) { handleAction(hit.dataset.action, hit.dataset, stage); fitStage(stage); }
  });
  bindKeyboard(stage);
  renderApp(stage);
}
fitStage(stage);
watchStageSize(stage);
export { app };
