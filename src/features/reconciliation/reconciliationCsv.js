import { cell } from '../ledger/csv.js'
import { utcDay } from '../ledger/recordDates.js'

export function reconciliationCsv(result) {
  const rows = [['Status','Date (UTC)','Imported reference','Ledger entry','Amount (INR)']]
  for (const match of result.matched) {
    rows.push(['Matched', match.statement.date, match.statement.id, match.ledger.id, match.statement.delta / 100])
  }
  for (const item of result.missingLocal) {
    rows.push(['Missing locally', item.date, item.id, '', item.delta / 100])
  }
  for (const item of result.missingStatement) {
    rows.push(['Missing in import', utcDay(item.at), '', item.id, item.delta / 100])
  }
  for (const group of result.ambiguous) {
    for (const item of group.statement) rows.push(['Ambiguous import', item.date, item.id, '', item.delta / 100])
    for (const item of group.ledger) rows.push(['Ambiguous ledger', utcDay(item.at), '', item.id, item.delta / 100])
  }
  return rows.map(row => row.map(cell).join(',')).join('\r\n')
}
