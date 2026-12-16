import { Link } from 'react-router-dom'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import MovementForm from './MovementForm.jsx'
import EntryTable from './EntryTable.jsx'
export default function TransactionsPage() {
  const { state, error, apply } = useLedger()
  return <div className="space-y-6"><PageHeader eyebrow="Local sandbox" title="Transactions" description="Practice deposits, withdrawals and transfers. No actual money moves." />
    {error && <p role="alert" className="text-rose-300">{error}</p>}
    {state && <><Card title="Record movement">{state.accounts.some(a => !a.archived) ? <MovementForm accounts={state.accounts.filter(a => !a.archived)} apply={apply} /> : <Link className="text-emerald-300" to="/accounts">Create an account first</Link>}</Card>
      <Card title="Ledger entries"><EntryTable entries={[...state.entries].reverse()} accounts={state.accounts} /></Card></>}
  </div>
}
