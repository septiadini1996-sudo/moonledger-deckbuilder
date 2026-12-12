// Event choices: pay the price written on the door.
import { ALL_CARDS } from "../depth/catalogue-of-240-cards.js";
import { ALL_CHARMS } from "../depth/catalogue-of-96-charms.js";
import { ALL_TONICS } from "../depth/catalogue-of-24-tonics.js";
import { tonicSlots } from "./charm-hooks.js";
import { gainCharm } from "./gain-a-charm.js";
import { heal, gainGold } from "./run-state.js";
import { upgradeRandomCard } from "./upgrade-a-card.js";

export function applyEventChoice(run, choiceIndex) {
  const effect = run.event.choices[choiceIndex].effect;
  const notes = [];
  if (effect.gold) { gainGold(run, effect.gold); notes.push(`${effect.gold > 0 ? "+" : ""}${effect.gold} gold`); }
  if (effect.hp) {
    if (effect.hp > 0) notes.push(`healed ${heal(run, effect.hp)}`);
    else { run.hp += effect.hp; notes.push(`lost ${-effect.hp} HP`); }
  }
  if (effect.maxHp) { run.maxHp += effect.maxHp; run.hp += effect.maxHp; notes.push(`+${effect.maxHp} max HP`); }
  if (effect.card) {
    const pool = ALL_CARDS.filter((c) =>
      effect.card === "any" ? !c.upgraded :
      effect.card === "rare" ? c.rarity === "rare" :
      c.family.toLowerCase() === effect.card);
    const card = run.rng.pick(pool);
    run.deck.push(card.id);
    notes.push(`gained ${card.name}`);
  }
  if (effect.charm) {
    const fresh = ALL_CHARMS.filter((c) => !run.charms.includes(c.id));
    if (fresh.length) notes.push(gainCharm(run, run.rng.pick(fresh).id));
  }
  if (effect.tonic && run.tonics.length < tonicSlots(run)) {
    const tonic = run.rng.pick(ALL_TONICS);
    run.tonics.push(tonic.id);
    notes.push(`gained ${tonic.name}`);
  }
  if (effect.remove && run.deck.length > 5) {
    const idx = run.rng.int(run.deck.length);
    run.deck.splice(idx, 1);
    notes.push("a card was crossed out");
  }
  if (effect.upgrade) {
    for (let i = 0; i < effect.upgrade; i++) upgradeRandomCard(run);
    notes.push("a card was moonlit");
  }
  if (run.hp <= 0) { run.hp = 0; run.over = true; run.screen = "lost"; }
  return notes.join(" · ");
}
