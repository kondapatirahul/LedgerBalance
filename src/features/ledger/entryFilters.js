import { utcDay } from './recordDates.js'
export function filterEntries(entries, accounts, { search = '', accountId = '', kind = '', from = '', to = '' } = {}) {
  if (from && to && from > to) throw new Error('Start date must precede end date.')
  const names = new Map(accounts.map(a => [a.id, a.name]))
  const query = search.trim().toLowerCase()
  return entries.filter(e => (!accountId || e.accountId === accountId) && (!kind || e.kind === kind) && (!from || utcDay(e.at) >= from) && (!to || utcDay(e.at) <= to) && (!query || `${names.get(e.accountId) ?? ''} ${e.note ?? ''} ${e.movementId}`.toLowerCase().includes(query)))
}
