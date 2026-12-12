// Upgrade a card.
export function upgradeRandomCard(run) {
  const plain = run.deck.filter((id) => !id.endsWith("-moonlit"));
  if (!plain.length) return false;
  const id = run.rng.pick(plain);
  run.deck[run.deck.indexOf(id)] = `${id}-moonlit`;
  return true;
}
