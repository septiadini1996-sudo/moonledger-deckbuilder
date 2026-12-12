// Bot fights: greedy card play, thieves first, ward when it matters.
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { playCard, canPlay } from "./play-a-card.js";
import { endTurn } from "./end-the-turn.js";
import { projectTurn } from "./plan-banner.js";
import { livingEnemies } from "./damage-and-death.js";
import { useTonic } from "./use-a-tonic.js";

function cardScore(run, card) {
  const e = card.effects;
  const take = projectTurn(run).take;
  let score = (e.hit || 0) + (e.hitAll || 0) * 2 + (e.wane || 0) * 3 +
    (e.waneAll || 0) * 5 + (e.delay || 0) * 6 + (e.delayAll || 0) * 9 +
    (e.draw || 0) * 3 + (e.energy || 0) * 4 + (e.strength || 0) * 6 +
    (e.heal || 0) * 0.6 + (e.gold || 0) * 0.1;
  if (take > 0) score += Math.min(e.ward || 0, take) * 1.4;
  else score += (e.ward || 0) * 0.3;
  return score - card.cost * 1.5;
}

export function botFight(run) {
  let guard = 0;
  while (!run.combat.over && guard++ < 300) {
    if (run.hp < run.maxHp * 0.35 && run.tonics.length) useTonic(run, 0);
    let best = -1;
    let bestScore = 0.5;
    run.combat.hand.forEach((id, i) => {
      const card = cardById(id);
      if (!canPlay(run, card)) return;
      const score = cardScore(run, card);
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best === -1) { endTurn(run); continue; }
    const living = livingEnemies(run);
    let target = 0;
    living.forEach((e, i) => {
      if (e.intent.kind === "steal") target = i;
      else if (e.hp < living[target].hp && living[target].intent.kind !== "steal") target = i;
    });
    playCard(run, best, target);
  }
}
