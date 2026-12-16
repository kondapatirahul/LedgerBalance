import {amountRange} from './amountRange.js'
import { utcDay, validateDay } from './recordDates.js'
export function filterEntries(entries, accounts, { search = '', accountId = '', kind = '', from = '', to = '', min = '', max = '' } = {}) {
  validateDay(from);validateDay(to)
  if (from && to && from > to) throw new Error('Start date must precede end date.')
  const {lower,upper}=amountRange(min,max)
  const names = new Map(accounts.map(a => [a.id, a.name]))
  const query = search.trim().toLowerCase()
  return entries.filter(e => ((!min && !max) || (Math.abs(e.delta)>=lower && Math.abs(e.delta)<=upper)) && (!accountId || e.accountId === accountId) && (!kind || e.kind === kind) && (!from || utcDay(e.at) >= from) && (!to || utcDay(e.at) <= to) && (!query || `${names.get(e.accountId) ?? ''} ${e.note ?? ''} ${e.movementId}`.toLowerCase().includes(query)))
}
