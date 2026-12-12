// Draw cards: reshuffle the discard when the draw pile runs out.
export function drawCards(run, count) {
  const combat = run.combat;
  for (let i = 0; i < count; i++) {
    if (combat.drawPile.length === 0) {
      if (combat.discard.length === 0) break;
      combat.drawPile = run.rng.shuffle(combat.discard);
      combat.discard = [];
    }
    if (combat.hand.length < 10) combat.hand.push(combat.drawPile.pop());
  }
}
