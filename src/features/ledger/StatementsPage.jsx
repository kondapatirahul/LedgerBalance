import BalanceHistory from './BalanceHistory.jsx'
import MonthlyFlow from './MonthlyFlow.jsx'
import StatementInsights from './StatementInsights.jsx'
import { utcRange } from './dateRanges.js'
import { useState } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { buildStatement } from './statements.js'
import { statementCsv, downloadCsv } from './csv.js'
import StatementTable from './StatementTable.jsx'
export default function StatementsPage() {
  const { state, error } = useLedger()
  const [account, setAccount] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  let statement = null
  let issue = ''
  if (state && account) { try { statement = buildStatement(state, account, from, to) } catch (e) { issue = e.message } }
  return <div className="space-y-6"><PageHeader eyebrow="Local sandbox" title="Statements" description="Review fictional account history by UTC date and export a CSV." />
    {(error || issue) && <p role="alert" className="text-rose-300">{error || issue}</p>}
    {state && <><Card title="Statement filters"><div className="flex flex-wrap gap-2 mb-4">{[['week','Last 7 days'],['month','This month'],['previousMonth','Previous month'],['year','Year to date'],['all','All dates']].map(([key,label])=><button key={key} className="ledger-action" onClick={()=>{const range=utcRange(key);setFrom(range.from);setTo(range.to)}}>{label}</button>)}</div><div className="ledger-form"><label>Account<select value={account} onChange={e => setAccount(e.target.value)}><option value="">Choose account</option>{state.accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label><label>From<input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label><label>To<input type="date" value={to} onChange={e => setTo(e.target.value)} /></label></div></Card>
      <Card title="Monthly cash flow"><MonthlyFlow entries={state.entries}/></Card>{statement && <Card title="Account statement" action={<button className="ledger-action" onClick={() => downloadCsv(statementCsv(statement), 'sandbox-statement.csv')}>Export CSV</button>}><StatementInsights statement={statement} /><BalanceHistory statement={statement}/><StatementTable statement={statement} /></Card>}</>}
  </div>
}
