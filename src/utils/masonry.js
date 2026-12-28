/**
 * Shares items between columns, always adding to the shortest one.
 * `weights` are the relative column widths; `getRatio` returns height / width.
 */
export function splitIntoColumns(items, weights, getRatio) {
  const columns = weights.map((weight) => ({ weight, height: 0, items: [] }))
  for (const item of items) {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a))
    shortest.items.push(item)
    shortest.height += shortest.weight * getRatio(item) + 0.2
  }
  return columns
}
