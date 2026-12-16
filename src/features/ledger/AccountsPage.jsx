import AccountFilters from './AccountFilters.jsx'
import {accountDirectory} from './accountDirectory.js'
import AccountActivity from './AccountActivity.jsx'
import {activityIndex} from './activityIndex.js'
import {balanceIndex} from './balanceIndex.js'
import AccountBreakdown from './AccountBreakdown.jsx'
import BackupPanel from './BackupPanel.jsx'
import AccountActions from './AccountActions.jsx'
import { useState } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { createAccount } from './accounts.js'
import { displayAmount } from './money.js'
export default function AccountsPage() {
  const { state, error, apply } = useLedger()
  const activity=activityIndex(state?.entries??[])
  const balances=balanceIndex(state?.entries??[])
  const [name, setName] = useState('')
  const [filters,setFilters]=useState({search:'',type:'',status:'all'})
  const visible=accountDirectory(state?.accounts??[],filters)
  const [type, setType] = useState('bank')
  function submit(event) {
    event.preventDefault()
    if (apply(current => createAccount(current, { name, type }, crypto.randomUUID(), new Date().toISOString()))) setName('')
  }
  return <div className="space-y-6">
    <PageHeader eyebrow="Local sandbox" title="Accounts" description="Create fictional INR accounts stored on this browser. Do not enter real financial information." />
    {error && <p role="alert" className="text-rose-300">{error}</p>}
    {state && <><Card title="New account"><form onSubmit={submit} className="ledger-form">
      <label>Account name<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Account type<select value={type} onChange={e => setType(e.target.value)}><option value="bank">Bank</option><option value="cash">Cash</option><option value="savings">Savings</option></select></label>
      <button>Create account</button>
    </form></Card><Card title="Your sandbox accounts">
      <AccountFilters filters={filters} update={(key,value)=>setFilters(f=>({...f,[key]:value}))}/>
      <p>{visible.length} of {state.accounts.length} accounts</p>
      {!visible.length && <p>No matching accounts.</p>}
      <div className="grid gap-4 sm:grid-cols-2">{visible.map(account => <article key={account.id} className="rounded-xl border border-slate-700 p-4"><h3>{account.name}</h3><p className="text-slate-400">{account.type}</p><p className="mt-3 text-xl font-semibold">{displayAmount(balances.get(account.id)??0)}</p><AccountActivity activity={activity.get(account.id)}/><AccountActions account={account} apply={apply} /></article>)}</div>
    </Card><Card title="Account breakdown"><AccountBreakdown state={state}/></Card><Card title="Workspace backup"><BackupPanel state={state} apply={apply} /></Card></>}
  </div>
}
