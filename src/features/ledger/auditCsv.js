import { cell } from './csv.js'
export function auditCsv(events) {
  return [['ID','Date','Action','Detail'],...events.map(e=>[e.id,e.at,e.action,e.detail])].map(row=>row.map(cell).join(',')).join('\r\n')
}
