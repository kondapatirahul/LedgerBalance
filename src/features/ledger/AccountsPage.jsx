import AccountFilters from './AccountFilters.jsx'
import {accountDirectory} from './accountDirectory.js'
import AccountActivity from './AccountActivity.jsx'
import {activityIndex} from './activityIndex.js'
import {balanceIndex} from './balanceIndex.js'
import AccountBreakdown from './AccountBreakdown.jsx'
import BackupPanel from './BackupPanel.jsx'
import AccountActions from './AccountActions.jsx'
import { useEffect, useState } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { createAccount } from './accounts.js'
import { displayAmount } from './money.js'
import { Landmark, Wallet, PiggyBank } from 'lucide-react'
import { Copy, Check, Eye, EyeOff } from 'lucide-react'
function highlightAccountName(name, search) {
  const query = search.trim()
  if (!query) return name

  const index = name.toLowerCase().indexOf(query.toLowerCase())
  if (index === -1) return name

  return <>
    {name.slice(0, index)}
    <mark className="rounded bg-amber-400/30 px-0.5 text-amber-200">
      {name.slice(index, index + query.length)}
    </mark>
    {name.slice(index + query.length)}
  </>
}

export default function AccountsPage() {
  const { state, error, apply } = useLedger()
  const activity=activityIndex(state?.entries??[])
  const balances=balanceIndex(state?.entries??[])
  const [name, setName] = useState('')
  const [filters,setFilters]=useState({search:'',type:'',status:'all'})
  const visible=accountDirectory(state?.accounts??[],filters)
  const accountTypeCounts = (state?.accounts ?? []).reduce((counts, account) => {
    counts[account.type] = (counts[account.type] ?? 0) + 1
    return counts
  }, { bank: 0, cash: 0, savings: 0 })
  const [type, setType] = useState('bank')
  const [copiedAccountId, setCopiedAccountId] = useState(null)
  const [copyError, setCopyError] = useState('')
  const [balancesVisible, setBalancesVisible] = useState(true)

  useEffect(() => {
    if (copiedAccountId === null) return

    const timeoutId = window.setTimeout(() => {
      setCopiedAccountId(null)
    }, 2000)

    return () => window.clearTimeout(timeoutId)
  }, [copiedAccountId])
  async function copyAccountName(account) {
    try {
      await navigator.clipboard.writeText(account.name)
      setCopiedAccountId(account.id)
      setCopyError('')
    } catch {
      setCopiedAccountId(null)
      setCopyError('Unable to copy account name.')
    }
  }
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
      <AccountFilters filters={filters} counts={accountTypeCounts} update={(key,value)=>setFilters(f=>({...f,[key]:value}))}/>{copyError && <p role="alert" className="text-sm text-rose-300">{copyError}</p>}
      <div className="flex items-center justify-between gap-3"><p>{visible.length} of {state.accounts.length} accounts</p><button type="button" onClick={() => setBalancesVisible(value => !value)} aria-label={balancesVisible ? "Hide account balances" : "Show account balances"} className="flex items-center gap-2 rounded p-2 text-sm text-slate-400 hover:text-white">{balancesVisible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}{balancesVisible ? "Hide balances" : "Show balances"}</button></div>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-slate-700 p-3"><p className="text-sm text-slate-400">Bank</p><p className="text-xl font-semibold">{accountTypeCounts.bank}</p></div>
        <div className="rounded-lg border border-slate-700 p-3"><p className="text-sm text-slate-400">Cash</p><p className="text-xl font-semibold">{accountTypeCounts.cash}</p></div>
        <div className="rounded-lg border border-slate-700 p-3"><p className="text-sm text-slate-400">Savings</p><p className="text-xl font-semibold">{accountTypeCounts.savings}</p></div>
      </div>
      {!state.accounts.length ? <p className="rounded-lg border border-dashed border-slate-700 p-4 text-sm text-slate-400">No accounts yet. Create your first sandbox account using the form above.</p> : !visible.length ? <p className="rounded-lg border border-dashed border-slate-700 p-4 text-sm text-slate-400">No matching accounts. Try adjusting or clearing your filters.</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">{visible.map(account => <article key={account.id} className="rounded-xl border border-slate-700 p-4"><div className="flex items-center gap-2"><h3>{highlightAccountName(account.name, filters.search)}</h3><button type="button" onClick={() => copyAccountName(account)} aria-label="Copy account name" title="Copy account name" className="rounded p-1 text-slate-400 hover:text-white">{copiedAccountId === account.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}</button>{copiedAccountId === account.id && <span role="status" className="text-xs text-emerald-400">Copied!</span>}</div><p className="text-slate-400 flex items-center gap-2">{account.type === 'bank' ? <Landmark size={16} aria-hidden="true" /> : account.type === 'cash' ? <Wallet size={16} aria-hidden="true" /> : <PiggyBank size={16} aria-hidden="true" />}{account.type}</p><p className="mt-3 text-xl font-semibold">{balancesVisible ? (balances.get(account.id)??0) === 0 ? <span className="text-slate-400">Zero balance</span> : displayAmount(balances.get(account.id)??0) : "₹ ••••••"}</p><AccountActivity activity={activity.get(account.id)}/><AccountActions account={account} apply={apply} /></article>)}</div>
    </Card><Card title="Account breakdown"><AccountBreakdown state={state}/></Card><Card title="Workspace backup"><BackupPanel state={state} apply={apply} /></Card></>}
  </div>
}
