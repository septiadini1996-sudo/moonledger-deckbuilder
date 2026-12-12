import { livingEnemies } from "./damage-and-death.js";
export function projectTurn(run) {
  const combat = run.combat, notes = [];
  const sim = livingEnemies(run).map((e) => (
    { name: e.name, hp: e.hp, wane: e.wane, intent: { ...e.intent } }));
  let wardLeft = combat.ward, take = 0;
  for (let phase = combat.phase + 1; phase <= 6; phase++) {
    for (const foe of sim) if (foe.hp > 0 && foe.wane > 0) foe.hp -= foe.wane;
    for (const foe of sim) {
      const intent = foe.intent;
      if (intent.resolved || intent.phase !== phase) continue;
      if (foe.hp <= 0) {
        if (intent.kind === "steal") notes.push(`${foe.name} theft foiled`);
      } else if (intent.kind === "strike") {
        const blocked = Math.min(wardLeft, intent.amount);
        wardLeft -= blocked; take += intent.amount - blocked;
        notes.push(blocked >= intent.amount
          ? `${foe.name} ${intent.amount}@${phase} held WARD ${combat.ward}`
          : `${foe.name} hits ${intent.amount}@${phase}`);
      } else if (intent.kind === "steal") {
        notes.push(`${foe.name} steals ${intent.amount}@${phase}`);
      }
    }
  }
  for (const foe of sim) {
    if (!foe.intent.resolved && foe.intent.phase > 6 && foe.hp > 0) {
      notes.push(`${foe.name} is pushed past PHASE 6`);
    }
  }
  const burst = sim.filter((f) => f.hp > 0 && f.wane > 0)
    .reduce((sum, f) => sum + f.wane * 2, 0);
  return { take, notes, eclipse: { in: 6 - combat.phase, burst, ward: wardLeft } };
}
export function planBannerText(run) {
  const { notes, eclipse } = projectTurn(run);
  const plan = notes.length ? `PLAN: ${notes.slice(0, 3).join(" · ")}`
    : "PLAN: the moon is quiet · strike freely";
  if (eclipse.burst + eclipse.ward <= 0) return plan;
  const wardStrike = eclipse.ward > 0 ? ` · WARD ${eclipse.ward} STRIKES` : "";
  return `${plan}\nECLIPSE IN ${eclipse.in} PHASES: WANE BURSTS ${eclipse.burst}${wardStrike}`;
}
export function incomingTotal(run) {
  return livingEnemies(run)
    .filter((f) => !f.intent.resolved && f.intent.kind === "strike"
      && f.intent.phase <= 6)
    .reduce((sum, f) => sum + f.intent.amount, 0);
}
