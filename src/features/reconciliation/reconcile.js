import { utcDay } from '../ledger/recordDates.js'
import { addAmount } from '../ledger/money.js'

function groupByKey(items, keyOf) {
  const result = new Map()
  for (const item of items) {
    const key = keyOf(item)
    const group = result.get(key) ?? []
    group.push(item)
    result.set(key, group)
  }
  return result
}

export function reconcileStatement(entries, statementRows, accountId) {
  if (!accountId) throw new Error('Choose an account.')
  if (!statementRows.length) throw new Error('Import a statement first.')
  const dates = statementRows.map(row => row.date).sort()
  const from = dates[0]
  const to = dates.at(-1)
  const relevant = entries.filter(entry => {
    if (entry.accountId !== accountId) return false
    const date = utcDay(entry.at)
    return date >= from && date <= to
  })
  const external = groupByKey(statementRows, row => `${row.date}|${row.delta}`)
  const local = groupByKey(relevant, row => `${utcDay(row.at)}|${row.delta}`)
  const matched = []
  const ambiguous = []
  const missingLocal = []
  const missingStatement = []
  for (const key of new Set([...external.keys(), ...local.keys()])) {
    const imported = external.get(key) ?? []
    const ledger = local.get(key) ?? []
    if (imported.length === 1 && ledger.length === 1) {
      matched.push({ statement: imported[0], ledger: ledger[0] })
    } else if (!imported.length) {
      missingStatement.push(...ledger)
    } else if (!ledger.length) {
      missingLocal.push(...imported)
    } else {
      ambiguous.push({ key, statement: imported, ledger })
    }
  }
  const sum = items => items.reduce((total, item) => addAmount(total, item.delta), 0)
  const statementNet = sum(statementRows)
  const ledgerNet = sum(relevant)
  return {
    from, to, matched, ambiguous, missingLocal, missingStatement,
    statementNet, ledgerNet,
    difference: addAmount(statementNet, -ledgerNet),
    complete: !ambiguous.length && !missingLocal.length && !missingStatement.length
  }
}
