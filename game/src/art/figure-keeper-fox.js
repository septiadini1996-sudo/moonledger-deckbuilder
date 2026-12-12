// The Ledger Fox: waistcoat, spectacles, purse always open.
import { foxFigure } from "./figure-fox.js";

export function keeperFoxFigure() {
  return `${foxFigure("#c96a2e")}
  <path d="M48 104 L62 150 L76 118 L90 150 L104 104 Q76 92 48 104 Z" fill="#3d3a6e" stroke="#1c1a3c" stroke-width="3"/>
  <circle cx="62" cy="62" r="13" fill="none" stroke="#e8b64c" stroke-width="3"/>
  <circle cx="90" cy="62" r="13" fill="none" stroke="#e8b64c" stroke-width="3"/>
  <path d="M75 62 L77 62" stroke="#e8b64c" stroke-width="3"/>`;
}
