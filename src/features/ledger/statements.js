import { utcDay, validateDay } from './recordDates.js'
import { addAmount } from './money.js'
export function buildStatement(state, accountId, from = '', to = '') {
  if (!state.accounts.some(account => account.id === accountId)) throw new Error('Choose an account.')
  validateDay(from);validateDay(to)
  if (from && to && from > to) throw new Error('Start date must precede end date.')
  let opening = 0
  const entries = []
  const sorted = state.entries.filter(e => e.accountId === accountId).sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
  for (const entry of sorted) {
    const date = utcDay(entry.at)
    if (from && date < from) opening = addAmount(opening, entry.delta)
    else if (!to || date <= to) entries.push(entry)
  }
  let closing = opening
  const rows = entries.map(entry => ({ ...entry, balance: closing = addAmount(closing, entry.delta) }))
  return { opening, closing, rows }
}
