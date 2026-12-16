import { utcDay, validateDay } from './recordDates.js'
export function filterEvents(events, { action = '', search = '', from = '', to = '' } = {}) {
  validateDay(from);validateDay(to)
  const query = search.trim().toLowerCase()
  if (from && to && from > to) throw new Error('Invalid audit date range.')
  return events.filter(event => (!from || utcDay(event.at) >= from) && (!to || utcDay(event.at) <= to) && (!action || event.action === action) && (!query || `${event.action} ${event.detail}`.toLowerCase().includes(query))).slice().reverse()
}
