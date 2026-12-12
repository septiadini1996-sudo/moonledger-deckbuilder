export const sum = (list, fn = (x) => x) => list.reduce((a, x) => a + fn(x), 0);
export const commas = (n) => Math.round(n).toLocaleString("en-US");
export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
