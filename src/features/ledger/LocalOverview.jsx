import { Link } from 'react-router-dom'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { summarizeLedger } from './overview.js'
import { displayAmount } from './money.js'
export default function LocalOverview() {
  const { state, error } = useLedger()
  const summary = state ? summarizeLedger(state) : null
  return <Card title="Your local sandbox" description="Browser records only. The sample dashboard below is separate." action={<Link className="text-emerald-300" to="/accounts">Manage accounts</Link>}>
    {error && <p role="alert">{error}</p>}
    {summary && <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[['Accounts', summary.accounts], ['Balance', displayAmount(summary.balance)], ['Deposits', displayAmount(summary.deposits)], ['Withdrawals', displayAmount(summary.withdrawals)]].map(([label, value]) => <div key={label} className="rounded-xl border border-slate-800 p-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 font-semibold">{value}</p></div>)}</div>}
  </Card>
}
