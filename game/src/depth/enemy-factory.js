// Enemy factory: one species, six ranks of trouble.
const RANKS = ["", "PALE ", "OLD ", "MOONLIT ", "ELDER ", "ANCIENT "];

export function buildSpecies(species, role, art, hue, baseHp, baseDmg, pattern) {
  return RANKS.map((prefix, rank) => ({
    id: `${species.toLowerCase()}-${rank}`,
    name: `${prefix}${species}`,
    species, role, art, hue, rank,
    hp: Math.round(baseHp * (1 + rank * 0.45)),
    dmg: baseDmg + rank * 2,
    pattern,
    floor: rank < 2 ? 1 : rank < 4 ? 2 : 3,
    gold: 12 + rank * 7,
  }));
}
