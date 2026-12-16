import {balanceHistory} from './balanceHistory.js'
import {displayAmount} from './money.js'
export default function BalanceHistory({statement}) {
  const {low,high,change}=balanceHistory(statement)
  return <section className="rounded-xl border border-slate-700 p-4 mb-4"><h3>Balance history</h3><dl className="grid gap-3 sm:grid-cols-2"><div><dt>Lowest balance</dt><dd>{displayAmount(low)}</dd></div><div><dt>Highest balance</dt><dd>{displayAmount(high)}</dd></div></dl><p>Closing balance {change} compared with opening balance.</p></section>
}
