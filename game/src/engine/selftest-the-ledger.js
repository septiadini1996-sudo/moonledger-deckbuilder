import { CATALOGUE } from "../depth/catalogue-counts.js";
import { botRun } from "./bot-plays-the-run.js";
import { newRun } from "./run-state.js";
import { stageCoverCombat } from "../shots/stage-cover-combat.js";
import { projectTurn, planBannerText } from "./plan-banner.js";
export function runSelftest() {
  const checks = [], check = (name, ok) => checks.push({ name, ok: Boolean(ok) });
  const want = { cards: 240, forms: 480, charms: 96, enemies: 72, bosses: 9, events: 48, tonics: 24, eclipses: 20, keepers: 3, rooms: 48 };
  for (const [k, n] of Object.entries(want)) check(`${n} ${k}`, CATALOGUE[k] === n);
  const run = newRun({ seed: "SELFTEST" });
  check("48 room columns", run.map.reduce((a, f) => a + f.columns.length, 0) === 48);
  check("boss ends each floor", run.map.every((f) => f.columns[15][0].type === "boss"));
  const a = botRun("MOON"), b = botRun("MOON");
  check("same seed, same result", a.won === b.won && a.hp === b.hp && a.stats.damageDealt === b.stats.damageDealt && a.deck.length === b.deck.length);
  check("bot can win", a.won && a.room === 48);
  const rs = ["WARD", "PHASE", "WANE", "NIGHT", "K4T9"].map((s) => botRun(s));
  check("bot can lose, gold finite", rs.some((r) => !r.won) && rs.every((r) => Number.isFinite(r.gold)));
  const cover = stageCoverCombat();
  check("cover take is 6", projectTurn(cover).take === 6);
  check("cover foils theft", planBannerText(cover).includes("theft foiled"));
  check("cover piles sum", cover.combat.drawPile.length + cover.combat.hand.length + cover.combat.discard.length + 1 === cover.deck.length);
  const failed = checks.filter((c) => !c.ok);
  return { checks, passed: checks.length - failed.length, failed };
}
