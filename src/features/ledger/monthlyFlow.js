import { addAmount } from './money.js'
export function monthlyFlow(entries) {
  const months=new Map()
  for(const entry of entries){
    if(entry.kind==='transfer') continue
    const month=new Date(entry.at).toISOString().slice(0,7)
    const row=months.get(month)??{month,inflow:0,outflow:0,net:0}
    if(entry.kind==='deposit') row.inflow=addAmount(row.inflow,entry.delta)
    if(entry.kind==='withdrawal') row.outflow=addAmount(row.outflow,-entry.delta)
    row.net=addAmount(row.inflow,-row.outflow)
    months.set(month,row)
  }
  return [...months.values()].sort((a,b)=>b.month.localeCompare(a.month))
}
