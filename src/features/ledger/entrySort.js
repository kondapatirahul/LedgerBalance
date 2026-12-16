export function sortEntries(entries, order = 'recent') {
  const compare = {
    recent: (a,b) => Date.parse(b.at)-Date.parse(a.at),
    oldest: (a,b) => Date.parse(a.at)-Date.parse(b.at),
    largest: (a,b) => Math.abs(b.delta)-Math.abs(a.delta),
    smallest: (a,b) => Math.abs(a.delta)-Math.abs(b.delta)
  }[order]
  if (!['recent','oldest','largest','smallest'].includes(order)) throw new Error('Unknown sort order.')
  return [...entries].sort(compare)
}
