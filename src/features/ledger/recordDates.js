export function utcDay(value) {
  const date=new Date(value)
  if(!Number.isFinite(date.getTime())) throw new Error('Invalid record date.')
  return date.toISOString().slice(0,10)
}
