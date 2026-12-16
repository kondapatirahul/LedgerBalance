export function activityIndex(entries) {
  const index=new Map()
  for (const e of entries) {
    const row=index.get(e.accountId)??{count:0,last:null}
    row.count++
    if (!row.last || Date.parse(e.at)>Date.parse(row.last)) row.last=e.at
    index.set(e.accountId,row)
  }
  return index
}
