// Strict CSV parser for locally supplied statement files, including quoted fields.
export function parseCsv(text) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > 2_000_000) {
    throw new Error('CSV must be smaller than 2 MB.')
  }
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  let closed = false
  const pushField = () => {
    row.push(field)
    field = ''
    closed = false
  }
  const pushRow = () => {
    pushField()
    if (row.some(value => value !== '')) rows.push(row)
    row = []
    if (rows.length > 10_001) throw new Error('CSV must contain at most 10,000 records.')
  }
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (i === 0 && char === '\uFEFF') continue
    if (quoted) {
      if (char === '"') {
        if (text[i+1] === '"') {
          field += '"'
          i++
        } else {
          quoted = false
          closed = true
        }
      } else {
        field += char
      }
      continue
    }
    if (char === ',') {
      pushField()
    } else if (char === '\r' || char === '\n') {
      pushRow()
      if (char === '\r' && text[i+1] === '\n') i++
    } else if (closed) {
      throw new Error('Unexpected character after quoted field.')
    } else if (char === '"') {
      if (field !== '') throw new Error('Unexpected quote in CSV field.')
      quoted = true
    } else {
      field += char
    }
  }
  if (quoted) throw new Error('Unclosed CSV quote.')
  if (row.length || field || closed) pushRow()
  return rows
}
