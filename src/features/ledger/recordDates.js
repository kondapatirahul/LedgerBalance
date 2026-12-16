export function validateDay(value) {
  if(value==='') return
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid date filter.')
  const date=new Date(value+'T00:00:00Z')
  if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==value) throw new Error('Invalid date filter.')
}
export function utcDay(value) {
  const date=new Date(value)
  if(!Number.isFinite(date.getTime())) throw new Error('Invalid record date.')
  return date.toISOString().slice(0,10)
}
