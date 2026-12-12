// Selftest: catalogue counts, determinism, bot win and loss, 48 rooms.
import { CATALOGUE } from "../depth/catalogue-counts.js";
import { botRun } from "./bot-plays-the-run.js";
import { newRun } from "./run-state.js";
import { stageCoverCombat } from "../shots/stage-cover-combat.js";
import { projectTurn, planBannerText } from "./plan-banner.js";

export function runSelftest() {
  const checks = [];
  const check = (name, ok) => checks.push({ name, ok: Boolean(ok) });
  const want = { cards: 240, charms: 96, enemies: 72, bosses: 9,
    events: 48, tonics: 24, eclipses: 20, keepers: 3, rooms: 48 };
  for (const [key, n] of Object.entries(want)) {
    check(`${n} ${key}`, CATALOGUE[key] === n);
  }
  const run = newRun({ seed: "SELFTEST" });
  const columns = run.map.reduce((a, f) => a + f.columns.length, 0);
  check("map has 48 columns of rooms", columns === 48);
  check("boss ends each floor", run.map.every(
    (f) => f.columns[15][0].type === "boss"));
  const a = botRun("MOON");
  const b = botRun("MOON");
  check("same seed, same result",
    a.won === b.won && a.stats.damageDealt === b.stats.damageDealt &&
    a.hp === b.hp && a.deck.length === b.deck.length);
  check("bot can win a full run", a.won && a.room === 48);
  const results = ["WARD", "PHASE", "WANE", "NIGHT", "K4T9"]
    .map((seed) => botRun(seed));
  check("bot can also lose", results.some((r) => !r.won));
  check("no NaN gold", results.every((r) => Number.isFinite(r.gold)));
  const cover = stageCoverCombat();
  check("cover END TURN take is 6", projectTurn(cover).take === 6);
  check("cover plan foils the theft",
    planBannerText(cover).includes("theft foiled"));
  check("cover piles sum to deck",
    cover.combat.drawPile.length + cover.combat.hand.length +
    cover.combat.discard.length + 1 === cover.deck.length);
  const failed = checks.filter((c) => !c.ok);
  return { checks, passed: checks.length - failed.length, failed };
}
