// Play a card: pay, apply, then the moon turns one phase.
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { livingEnemies, checkCombatOver } from "./damage-and-death.js";
import { advancePhase } from "./phase-advance.js";
import { applyEffects } from "./apply-effects.js";

export function canPlay(run, card) {
  return !run.combat.over && run.combat.energy >= card.cost;
}

export function playCard(run, handIndex, targetIndex = 0) {
  const combat = run.combat;
  const cardId = combat.hand[handIndex];
  if (!cardId) return false;
  const card = cardById(cardId);
  if (!canPlay(run, card)) return false;
  combat.energy -= card.cost;
  combat.hand.splice(handIndex, 1);
  combat.playing = { cardId, targetIndex };
  run.stats.cardsPlayed += 1;
  const living = livingEnemies(run);
  const target = living[Math.min(targetIndex, living.length - 1)] || null;
  applyEffects(run, card.effects, target);
  if (card.effects.burn) combat.exhaust.push(cardId);
  else combat.discard.push(cardId);
  if (!checkCombatOver(run) && !card.quick) advancePhase(run);
  checkCombatOver(run);
  return true;
}

export function needsTarget(card) {
  const e = card.effects;
  return Boolean(e.hit || e.wane || e.delay);
}
