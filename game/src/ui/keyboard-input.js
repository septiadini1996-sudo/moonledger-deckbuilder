// Keyboard input: 1-9 play cards, E ends turn, arrows pick target.
import { app } from "./app-state.js";
import { handleAction } from "./handle-action.js";

export function bindKeyboard(stage) {
  window.addEventListener("keydown", (event) => {
    const run = app.run;
    if (!run || run.screen !== "combat") return;
    if (/^[1-9]$/.test(event.key)) {
      handleAction("play", { index: String(Number(event.key) - 1) }, stage);
    } else if (event.key.toLowerCase() === "e") {
      handleAction("end-turn", {}, stage);
    } else if (event.key === "ArrowRight") {
      app.ui.target = Math.min(run.combat.enemies.length - 1, app.ui.target + 1);
      handleAction("target", { index: String(app.ui.target) }, stage);
    } else if (event.key === "ArrowLeft") {
      app.ui.target = Math.max(0, app.ui.target - 1);
      handleAction("target", { index: String(app.ui.target) }, stage);
    }
  });
}
