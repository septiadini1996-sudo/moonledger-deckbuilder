// Tonics, second shelf: twelve stronger bottles.
export const SECOND_SHELF_TONICS = [
  ["Full Moon Milk", "🥛", "Heal 16, draw 1", { heal: 16, draw: 1 }],
  ["Phase Anchor", "⚓", "Delay all strikes 2", { delayAll: 2 }],
  ["Totality Tonic", "⚫", "WANE 6 to all", { waneAll: 6 }],
  ["Starfall Spirits", "⭐", "Hit all for 16", { hitAll: 16 }],
  ["Aegis Ale", "🍺", "Gain 22 WARD", { ward: 22 }],
  ["Comet Coffee", "☕", "Gain 3 energy", { energy: 3 }],
  ["Dividend Drops", "💧", "Gain 70 gold", { gold: 70 }],
  ["Briar Bitters", "🌹", "+3 strength this fight", { strength: 3 }],
  ["Ninth Wave Wine", "🌊", "Hit all 8, gain 10 WARD", { hitAll: 8, ward: 10 }],
  ["Golden Ledger Gin", "🍸", "Draw 2, gain 30 gold", { draw: 2, gold: 30 }],
  ["Moonshadow Mead", "🌒", "Delay all 1, heal 10", { delayAll: 1, heal: 10 }],
  ["The Last Bottle", "🍾", "Heal 30, draw 2", { heal: 30, draw: 2 }],
].map(([name, icon, text, effect], i) => ({
  id: `tonic-second-${i}`, name, icon, text, effect,
}));
