export function floatersView(run) {
  const n = run.combat.enemies.length;
  const positions = n < 2 ? [690] : n < 3 ? [572, 764] : [492, 654, 816];
  return run.combat.floaters.slice(-6).map((floater) => {
    const hero = floater.target === "hero";
    const left = hero ? 58 : (positions[floater.target] ?? 492) + 84;
    const top = hero ? 238 : 252;
    return `<div class="floater ${floater.kind}" style="left:${left}px;top:${top}px">${floater.text}</div>`;
  }).join("");
}
