import {cell} from './csv.js'
export function entriesCsv(entries,accounts) {
  const names=new Map(accounts.map(a=>[a.id,a.name]))
  return [['Date','Account','Movement ID','Type','Note','Amount (INR)'],...entries.map(e=>[e.at,names.get(e.accountId)??e.accountId,e.movementId,e.kind,e.note,e.delta/100])].map(row=>row.map(cell).join(',')).join('\r\n')
}
