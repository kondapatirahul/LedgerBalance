export function filterEvents(events, { action = '', search = '' } = {}) {
  const query = search.trim().toLowerCase()
  return events.filter(event => (!action || event.action === action) && (!query || `${event.action} ${event.detail}`.toLowerCase().includes(query))).slice().reverse()
}
