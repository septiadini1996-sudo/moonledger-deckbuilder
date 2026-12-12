import { KIND_TEXT, KIND_EFFECTS } from "./card-kinds.js";

export function buildFamily(family, plan, bases) {
  const cards = [];
  bases.forEach(([name, cost, amount, kind], i) => {
    const rarity = i < 8 ? "common" : i < 13 ? "uncommon" : "rare";
    cards.push({
      id: `${family.toLowerCase()}-${i}`,
      name, cost, family, rarity, amount, kind, plan,
      text: KIND_TEXT[kind](amount),
      effects: KIND_EFFECTS[kind](amount),
      quick: kind === "quickHit" || kind === "energyBurn",
    });
    const upAmount = amount + (amount >= 6 ? 3 : 2);
    cards.push({
      id: `${family.toLowerCase()}-${i}-moonlit`,
      name: `MOONLIT ${name}`, cost, family,
      rarity: rarity === "common" ? "uncommon" : "rare",
      amount: upAmount, kind, plan,
      text: KIND_TEXT[kind](upAmount),
      effects: KIND_EFFECTS[kind](upAmount),
      quick: kind === "quickHit" || kind === "energyBurn",
      upgraded: true,
    });
  });
  return cards;
}
