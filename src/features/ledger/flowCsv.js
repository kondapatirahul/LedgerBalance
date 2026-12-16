import { cell } from './csv.js'
export function flowCsv(rows) {
  return [['Month (UTC)','Inflow (INR)','Outflow (INR)','Net (INR)'],...rows.map(r=>[r.month,r.inflow/100,r.outflow/100,r.net/100])].map(r=>r.map(cell).join(',')).join('\r\n')
}
