// Playing card: the card mid-play, floating over the arena.
import { cardById } from "../depth/catalogue-of-240-cards.js";
import { cardView } from "./card-view.js";

export function playingCardView(run) {
  const playing = run.combat.playing;
  if (!playing) return "";
  const card = cardById(playing.cardId);
  return `<div class="playing-card" style="left:338px;top:190px">
    ${cardView(card)}
  </div>
  <div class="target-line" style="left:478px;top:272px;width:330px;transform:rotate(-4deg)"></div>`;
}
