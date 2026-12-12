export function fitStage(stage) {
  const box = stage.querySelector(".theatre");
  if (!box) return;
  const scale = Math.min(innerWidth / 1024, innerHeight / 640);
  box.style.transform = `translate(-50%,-50%) scale(${scale})`;
}
export const watchStageSize = (stage) =>
  addEventListener("resize", () => fitStage(stage));
