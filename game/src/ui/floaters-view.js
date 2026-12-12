// Floaters: damage numbers land where the hit landed.
export function floatersView(run) {
  const positions = [500, 668, 836];
  return run.combat.floaters.slice(-6).map((floater, i) => {
    const left = floater.target === "hero" ? 96 : positions[i % 3] + 52;
    const top = floater.target === "hero" ? 250 : 216;
    return `<div class="floater ${floater.kind}" style="left:${left}px;top:${top}px">${floater.text}</div>`;
  }).join("");
}
