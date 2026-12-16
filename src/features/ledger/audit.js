export function filterEvents(events, { action = '', search = '', from = '', to = '' } = {}) {
  const query = search.trim().toLowerCase()
  if (from && to && from > to) throw new Error('Invalid audit date range.')
  return events.filter(event => (!from || event.at.slice(0,10) >= from) && (!to || event.at.slice(0,10) <= to) && (!action || event.action === action) && (!query || `${event.action} ${event.detail}`.toLowerCase().includes(query))).slice().reverse()
}
