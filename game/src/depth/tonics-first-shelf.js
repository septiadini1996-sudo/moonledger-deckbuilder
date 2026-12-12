// Tonics, first shelf: twelve one-use bottles.
export const FIRST_SHELF_TONICS = [
  ["Moonwater", "🧪", "Heal 12", { heal: 12 }],
  ["Phase Cordial", "🍶", "Delay all strikes 1", { delayAll: 1 }],
  ["Wane Draught", "🌒", "WANE 4 to all", { waneAll: 4 }],
  ["Ember Tonic", "🔥", "Hit all for 10", { hitAll: 10 }],
  ["Ward Syrup", "🛡", "Gain 14 WARD", { ward: 14 }],
  ["Tempo Tea", "🍵", "Gain 2 energy, draw 2", { energy: 2, draw: 2 }],
  ["Gold Leaf Wine", "🍷", "Gain 45 gold", { gold: 45 }],
  ["Thorn Tincture", "🌿", "+2 strength this fight", { strength: 2 }],
  ["Tide Elixir", "🌊", "Heal 8, gain 8 WARD", { heal: 8, ward: 8 }],
  ["Ledger Ink", "🖋", "Draw 3 cards", { draw: 3 }],
  ["Eclipse Brandy", "🌑", "Delay all 1, WANE 2 to all", { delayAll: 1, waneAll: 2 }],
  ["Keeper's Reserve", "🏺", "Heal 20", { heal: 20 }],
].map(([name, icon, text, effect], i) => ({
  id: `tonic-first-${i}`, name, icon, text, effect,
}));
