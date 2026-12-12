// Event choices: pay the price written on the door.
import { ALL_CARDS } from "../depth/catalogue-of-240-cards.js";
import { ALL_CHARMS } from "../depth/catalogue-of-96-charms.js";
import { ALL_TONICS } from "../depth/catalogue-of-24-tonics.js";
import { tonicSlots } from "./charm-hooks.js";
import { gainCharm } from "./gain-a-charm.js";
import { heal, gainGold } from "./run-state.js";
import { upgradeRandomCard } from "./upgrade-a-card.js";
export function applyEventChoice(run, choiceIndex) {
  const fx = run.event.choices[choiceIndex].effect, notes = [];
  if (fx.gold) { gainGold(run, fx.gold); notes.push(`${fx.gold > 0 ? "+" : ""}${fx.gold} gold`); }
  if (fx.hp > 0) notes.push(`healed ${heal(run, fx.hp)}`);
  else if (fx.hp) { run.hp += fx.hp; notes.push(`lost ${-fx.hp} HP`); }
  if (fx.maxHp) { run.maxHp += fx.maxHp; run.hp += fx.maxHp; notes.push(`+${fx.maxHp} max HP`); }
  if (fx.card) {
    const pool = ALL_CARDS.filter((c) => fx.card === "any" ? !c.upgraded
      : fx.card === "rare" ? c.rarity === "rare" : c.family.toLowerCase() === fx.card);
    const card = run.rng.pick(pool);
    run.deck.push(card.id); notes.push(`gained ${card.name}`);
  }
  if (fx.charm) {
    const fresh = ALL_CHARMS.filter((c) => !run.charms.includes(c.id));
    if (fresh.length) notes.push(gainCharm(run, run.rng.pick(fresh).id));
  }
  if (fx.tonic && run.tonics.length < tonicSlots(run)) {
    const tonic = run.rng.pick(ALL_TONICS);
    run.tonics.push(tonic.id); notes.push(`gained ${tonic.name}`);
  }
  if (fx.remove && run.deck.length > 5) {
    run.deck.splice(run.rng.int(run.deck.length), 1);
    notes.push("a card was crossed out");
  }
  if (fx.upgrade) {
    for (let i = 0; i < fx.upgrade; i++) upgradeRandomCard(run);
    notes.push("a card was moonlit");
  }
  if (run.hp <= 0) { run.hp = 0; run.over = true; run.screen = "lost"; }
  return notes.join(" · ");
}
