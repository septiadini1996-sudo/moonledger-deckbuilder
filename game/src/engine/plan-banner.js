// The PLAN banner: one line that does the arithmetic for you.
import { livingEnemies } from "./damage-and-death.js";

// Simulate the rest of the turn: wane ticks and intents, in phase order.
export function projectTurn(run) {
  const combat = run.combat;
  const sim = livingEnemies(run).map((e) => ({
    name: e.name, hp: e.hp, wane: e.wane,
    intent: { ...e.intent },
  }));
  let ward = combat.ward;
  let take = 0;
  const notes = [];
  for (let phase = combat.phase + 1; phase <= 6; phase++) {
    for (const e of sim) if (e.hp > 0 && e.wane > 0) e.hp -= e.wane;
    for (const e of sim) {
      if (e.intent.resolved || e.intent.phase !== phase) continue;
      if (e.hp <= 0) {
        if (e.intent.kind === "steal") notes.push(`${e.name} theft foiled`);
        continue;
      }
      if (e.intent.kind === "strike") {
        const blocked = Math.min(ward, e.intent.amount);
        ward -= blocked;
        take += e.intent.amount - blocked;
        if (blocked >= e.intent.amount) {
          notes.push(`${e.name} ${e.intent.amount} PHASE ${phase} held by WARD ${combat.ward}`);
        } else {
          notes.push(`${e.name} hits ${e.intent.amount} PHASE ${phase}`);
        }
      } else if (e.intent.kind === "steal") {
        notes.push(`${e.name} steals ${e.intent.amount} on PHASE ${phase}`);
      }
    }
  }
  for (const e of sim) {
    if (!e.intent.resolved && e.intent.phase > 6 && e.hp > 0) {
      notes.push(`${e.name} is pushed past PHASE 6`);
    }
  }
  return { take, notes };
}

export function planBannerText(run) {
  const { notes } = projectTurn(run);
  if (notes.length === 0) return "PLAN: the moon is quiet · strike freely";
  return `PLAN: ${notes.slice(0, 3).join(" · ")}`;
}

export function incomingTotal(run) {
  return livingEnemies(run)
    .filter((e) => !e.intent.resolved && e.intent.kind === "strike" && e.intent.phase <= 6)
    .reduce((a, e) => a + e.intent.amount, 0);
}
