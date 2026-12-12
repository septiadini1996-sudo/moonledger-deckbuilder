// Catalogue footer: the depth, counted from the data, on every frame.
import { catalogueFooterText } from "../depth/catalogue-counts.js";

export function catalogueFooterView() {
  return `<div class="catalogue-footer">${catalogueFooterText()}</div>`;
}
