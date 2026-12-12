// Small helpers shared by engine and screens.
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const sum = (list, fn = (x) => x) => list.reduce((a, x) => a + fn(x), 0);
export const commas = (n) => Math.round(n).toLocaleString("en-US");

export function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export function announce(text) {
  const status = document.getElementById("status");
  if (status) status.textContent = text;
}
