// Event factory: every event is two priced choices.
export function buildEvents(kind, rows) {
  return rows.map(([title, text, a, b], i) => ({
    id: `${kind.toLowerCase()}-event-${i}`,
    kind, title, text,
    choices: [
      { label: a[0], effect: a[1] },
      { label: b[0], effect: b[1] },
    ],
  }));
}
