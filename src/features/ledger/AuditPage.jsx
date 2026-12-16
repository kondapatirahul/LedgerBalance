import AuditCounts from './AuditCounts.jsx'
import { useState } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { auditCsv } from './auditCsv.js'
import { downloadCsv } from './csv.js'
import { paginate } from './pagination.js'
import { filterEvents } from './audit.js'
export default function AuditPage() {
  const { state, error } = useLedger()
  const [search, setSearch] = useState('')
  const [action, setAction] = useState('')
  const [from,setFrom]=useState(''),[to,setTo]=useState(''),[page,setPage]=useState(1)
  let events=[],issue=''
  try { events=filterEvents(state?.events ?? [], {action,search,from,to}) } catch(e){issue=e.message}
  const result=paginate(events,page)
  return <div className="space-y-6"><PageHeader eyebrow="Local sandbox" title="Audit activity" description="Read-only view of browser activity. Local storage is editable and is not a tamper-proof audit log." />
    {(error||issue) && <p role="alert">{error||issue}</p>}
    {state && <Card title="Activity history"><AuditCounts events={state.events} onSelect={value=>{setAction(value);setPage(1)}}/><div className="ledger-form mb-5"><label>Search<input value={search} onChange={e => {setSearch(e.target.value);setPage(1)}} /></label><label>Action<select value={action} onChange={e => {setAction(e.target.value);setPage(1)}}><option value="">All actions</option>{[...new Set(state.events.map(e => e.action))].sort().map(a => <option key={a}>{a}</option>)}</select></label><label>From (UTC)<input type="date" value={from} onChange={e=>{setFrom(e.target.value);setPage(1)}}/></label><label>To (UTC)<input type="date" value={to} onChange={e=>{setTo(e.target.value);setPage(1)}}/></label><button disabled={!!issue} onClick={()=>downloadCsv(auditCsv(events),'sandbox-audit.csv')}>Export matching activity</button><button onClick={()=>{setSearch('');setAction('');setFrom('');setTo('');setPage(1)}}>Clear filters</button></div><p>{result.total} matching events</p>
      {!events.length && <p>No matching activity.</p>}<ul className="divide-y divide-slate-800">{result.rows.map(event => <li key={event.id} className="py-3"><p>{event.action}</p><p className="text-sm text-slate-400">{event.detail} · {new Date(event.at).toLocaleString('en-IN')}</p></li>)}</ul><div className="flex gap-3"><button className="ledger-action" disabled={result.current===1} onClick={()=>setPage(result.current-1)}>Previous</button><span>Page {result.current} of {result.pages}</span><button className="ledger-action" disabled={result.current===result.pages} onClick={()=>setPage(result.current+1)}>Next</button></div></Card>}
  </div>
}
