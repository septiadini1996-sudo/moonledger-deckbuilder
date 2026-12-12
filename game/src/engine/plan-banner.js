// The PLAN banner: one line that does the arithmetic for you.
import { livingEnemies } from "./damage-and-death.js";
// Simulate the rest of the turn: wane ticks and intents, in phase order.
export function projectTurn(run) {
  const combat = run.combat;
  const sim = livingEnemies(run).map((e) => ({ name: e.name, hp: e.hp, wane: e.wane, intent: { ...e.intent } }));
  let ward = combat.ward, take = 0;
  const notes = [];
  for (let phase = combat.phase + 1; phase <= 6; phase++) {
    for (const e of sim) if (e.hp > 0 && e.wane > 0) e.hp -= e.wane;
    for (const e of sim) {
      const it = e.intent;
      if (it.resolved || it.phase !== phase) continue;
      if (e.hp <= 0) {
        if (it.kind === "steal") notes.push(`${e.name} theft foiled`);
      } else if (it.kind === "strike") {
        const blocked = Math.min(ward, it.amount);
        ward -= blocked; take += it.amount - blocked;
        notes.push(blocked >= it.amount
          ? `${e.name} ${it.amount} PHASE ${phase} held by WARD ${combat.ward}`
          : `${e.name} hits ${it.amount} PHASE ${phase}`);
      } else if (it.kind === "steal") {
        notes.push(`${e.name} steals ${it.amount} on PHASE ${phase}`);
      }
    }
  }
  for (const e of sim) if (!e.intent.resolved && e.intent.phase > 6 && e.hp > 0)
    notes.push(`${e.name} is pushed past PHASE 6`);
  return { take, notes };
}
export function planBannerText(run) {
  const { notes } = projectTurn(run);
  return notes.length ? `PLAN: ${notes.slice(0, 3).join(" · ")}`
    : "PLAN: the moon is quiet · strike freely";
}
export function incomingTotal(run) {
  return livingEnemies(run)
    .filter((e) => !e.intent.resolved && e.intent.kind === "strike" && e.intent.phase <= 6)
    .reduce((a, e) => a + e.intent.amount, 0);
}
