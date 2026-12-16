import { monthlyFlow } from './monthlyFlow.js'
import { flowCsv } from './flowCsv.js'
import { downloadCsv } from './csv.js'
import { displayAmount } from './money.js'
export default function MonthlyFlow({entries}) {
  const rows=monthlyFlow(entries)
  return <div className="space-y-3"><p className="text-sm text-slate-400">All accounts · UTC months · excludes internal transfers</p>{rows.length?<><button className="ledger-action" onClick={()=>downloadCsv(flowCsv(rows),'sandbox-cash-flow.csv')}>Export cash flow</button><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr>{['Month','Inflow','Outflow','Net'].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.month} className="border-t border-slate-700"><td className="p-2">{r.month}</td>{['inflow','outflow','net'].map(k=><td key={k} className="p-2">{displayAmount(r[k])}</td>)}</tr>)}</tbody></table></div></>:<p>No external movements yet.</p>}</div>
}
