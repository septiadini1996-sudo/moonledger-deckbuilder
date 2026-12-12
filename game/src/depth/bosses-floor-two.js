// Floor two bosses: one ends the Long Gallery, chosen by seed.
export const FLOOR_TWO_BOSSES = [
  { id: "boss-gallery-fox", name: "THE GALLERY FOX", role: "BOSS OF THE GALLERY",
    art: "fox", hue: "#c96a2e", hp: 150, dmg: 13, floor: 2,
    pattern: ["steal", "strike", "strike", "steal"] },
  { id: "boss-owl-warden", name: "THE OWL WARDEN", role: "BOSS OF THE GALLERY",
    art: "owl", hue: "#8a6a3a", hp: 140, dmg: 12, floor: 2,
    pattern: ["buff", "strike", "ward", "strike"] },
  { id: "boss-stag-of-stairs", name: "THE STAG OF STAIRS", role: "BOSS OF THE GALLERY",
    art: "stag", hue: "#7a5a3a", hp: 165, dmg: 14, floor: 2,
    pattern: ["wait", "strike", "strike", "buff"] },
];
