// Reachable nodes: the next column, one row of drift allowed.
export function reachableNodes(run) {
  const floorMap = run.map[run.floor - 1];
  const col = run.col + 1;
  if (col > 15) return [];
  if (run.col < 0) return floorMap.columns[0];
  return floorMap.columns[col].filter(
    (node) => Math.abs(node.row - run.row) <= 1);
}
