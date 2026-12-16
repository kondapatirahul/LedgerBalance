export function utcRange(period, now = new Date()) {
  const end=now.toISOString().slice(0,10)
  if (period==='all') return {from:'',to:''}
  const start=new Date(now.getTime())
  if (period==='previousMonth') {
    start.setUTCDate(1)
    const last=new Date(start.getTime())
    last.setUTCDate(0)
    start.setUTCMonth(start.getUTCMonth()-1)
    return {from:start.toISOString().slice(0,10),to:last.toISOString().slice(0,10)}
  }
  if (period==='month') start.setUTCDate(1)
  else if (period==='year') { start.setUTCMonth(0,1) }
  else if (period==='week') start.setUTCDate(start.getUTCDate()-6)
  else throw new Error('Unknown date range.')
  return {from:start.toISOString().slice(0,10),to:end}
}
