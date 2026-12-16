export function paginate(items, page = 1, size = 15) {
  if (!Number.isInteger(size) || size < 1) throw new Error('Invalid page size.')
  const pages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(pages, Math.max(1, Number.isInteger(page) ? page : 1))
  return { current, pages, total: items.length, rows: items.slice((current-1)*size,current*size) }
}
