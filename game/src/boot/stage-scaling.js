// Stage scaling: the 1024x640 theatre fits any window.
export function fitStage(stage) {
  const theatre = stage.querySelector(".theatre");
  if (!theatre) return;
  const scale = Math.min(window.innerWidth / 1024, window.innerHeight / 640);
  theatre.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

export function watchStageSize(stage) {
  window.addEventListener("resize", () => fitStage(stage));
}
