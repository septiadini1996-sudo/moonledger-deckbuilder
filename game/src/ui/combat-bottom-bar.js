// Combat bottom: energy orb, the hand, piles and END TURN.
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { canPlay } from "../engine/play-a-card.js";
import { projectTurn } from "../engine/plan-banner.js";
import { cardView } from "./card-view.js";

export function combatBottomBar(run, selected) {
  const combat = run.combat;
  const hand = combat.hand.map((id, i) => {
    const card = cardById(id);
    const view = cardView(card, { playable: canPlay(run, card), index: i });
    return selected === i
      ? view.replace('class="card', 'class="card dealt" style="outline:4px solid var(--gold);transform:translateY(-16px)')
      : view;
  }).join("");
  const take = projectTurn(run).take;
  return `<div class="combat-bottom">
    <div class="energy-orb">
      <div class="energy-ball">${combat.energy}/${combat.maxEnergy}</div>
      <div class="energy-label">ENERGY</div>
      <div class="pile-line">DECK ${run.deck.length} · DRAW ${combat.drawPile.length}</div>
    </div>
    <div class="hand-row">${hand}</div>
    <div>
      <div class="discard-line">DISCARD ${combat.discard.length}</div>
      <button type="button" class="end-turn" data-action="end-turn">
        END TURN<small>${take > 0 ? `you take ${take}` : "you take 0"}</small>
      </button>
    </div>
  </div>`;
}
