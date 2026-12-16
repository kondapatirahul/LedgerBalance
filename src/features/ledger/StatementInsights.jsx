import { statementTotals } from './statementTotals.js'
import { displayAmount } from './money.js'
export default function StatementInsights({ statement }) {
  const totals=statementTotals(statement)
  return <div className="mb-4 space-y-3"><dl className="grid gap-3 sm:grid-cols-3">{[['Credits',totals.credits],['Debits',totals.debits],['Net movement',totals.net]].map(([label,value])=><div key={label} className="rounded-xl border border-slate-700 p-3"><dt className="text-slate-400">{label}</dt><dd>{displayAmount(value)}</dd></div>)}</dl><p>{totals.count} entries · {totals.reconciled?'Balances reconcile':'Balance discrepancy detected'}</p></div>
}
