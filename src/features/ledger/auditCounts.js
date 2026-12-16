export function auditCounts(events) {
  const counts=new Map()
  for(const event of events) counts.set(event.action,(counts.get(event.action)??0)+1)
  return [...counts].sort(([a],[b])=>a.localeCompare(b))
}
