// Eclipses: twenty steps of rising difficulty, chosen before a run.
export const ECLIPSES = [
  "The moon is kind.",
  "Enemies carry +2 HP.",
  "Elites appear sooner.",
  "Hearts heal 5 less.",
  "Bosses strike +1.",
  "Shops charge 10% more.",
  "Enemies carry +5 HP.",
  "One fewer tonic slot.",
  "Strikes land +1 harder.",
  "Events ask steeper prices.",
  "Enemies carry +9 HP.",
  "Bosses ward themselves.",
  "Gold rewards shrink.",
  "Strikes land +2 harder.",
  "Hearts heal 10 less.",
  "Enemies carry +14 HP.",
  "Elites travel in pairs.",
  "Bosses strike +3.",
  "The moon stops helping.",
  "Totality: everything, harder.",
].map((text, level) => ({ level, text }));

export function eclipseScaling(level) {
  return {
    enemyHp: 1 + level * 0.035,
    enemyDmg: Math.floor(level / 4),
    bossDmg: Math.floor(level / 5),
    healCut: Math.floor(level / 3),
    priceUp: 1 + level * 0.02,
  };
}
