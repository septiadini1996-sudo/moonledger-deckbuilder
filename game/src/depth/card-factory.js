import { KIND_TEXT, KIND_EFFECTS } from "./card-kinds.js";
const RARITY = ["common", "uncommon", "rare"];
// 15 bases x 2 depths (plain + DEEP) x 2 forms (plain + MOONLIT):
// 30 cards and 60 forms per family, 240 cards / 480 forms in all.
export function buildFamily(family, plan, bases) {
  const cards = [], slug = family.toLowerCase();
  for (const deep of [0, 1]) bases.forEach(([name, cost, amount, kind], i) => {
    const tier = i < 8 ? 0 : i < 13 ? 1 : 2;
    const amt = amount + deep * (amount >= 8 ? 3 : 2);
    const label = deep ? `DEEP ${name}` : name;
    for (const up of [0, 1]) {
      const value = amt + up * (amt >= 6 ? 3 : 2);
      cards.push({ id: `${slug}-${i + deep * 15}${up ? "-moonlit" : ""}`,
        name: up ? `MOONLIT ${label}` : label, cost, family,
        rarity: RARITY[Math.min(2, tier + deep + up)], amount: value,
        kind, plan, text: KIND_TEXT[kind](value),
        effects: KIND_EFFECTS[kind](value),
        quick: kind === "quickHit" || kind === "energyBurn",
        ...(deep ? { deep: true } : {}), ...(up ? { upgraded: true } : {}) });
    }
  });
  return cards;
}
