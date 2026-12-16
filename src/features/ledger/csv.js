export function cell(value) {
  let text = String(value ?? '')
  if (typeof value === 'string' && /^[\s]*[=+@-]/.test(text)) text = `'${text}`
  return `"${text.replaceAll('"', '""')}"`
}
export function statementCsv(statement) {
  const rows = [['Date (UTC)', 'Movement', 'Note', 'Amount (INR)', 'Balance (INR)'], ['', 'Opening balance', '', '', statement.opening / 100]]
  for (const row of statement.rows) rows.push([row.at, row.kind, row.note, row.delta / 100, row.balance / 100])
  rows.push(['', 'Closing balance', '', '', statement.closing / 100])
  return rows.map(row => row.map(cell).join(',')).join('\r\n')
}
export function downloadCsv(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url; link.download = filename
  document.body.append(link); link.click(); link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
