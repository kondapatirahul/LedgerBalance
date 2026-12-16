import { accountBreakdown } from './accountBreakdown.js'
import { displayAmount } from './money.js'
export default function AccountBreakdown({state}) {
  const rows=accountBreakdown(state)
  return rows.length?<div className="grid gap-3 sm:grid-cols-3">{rows.map(row=><article className="rounded-xl border border-slate-700 p-4" key={row.type}><h3 className="capitalize">{row.type}</h3><p>{displayAmount(row.balance)}</p><p className="text-sm text-slate-400">{row.active} active · {row.archived} archived</p></article>)}</div>:<p>No account balances yet.</p>
}
