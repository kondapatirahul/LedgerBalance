import { useState } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from './useLedger.js'
import { filterEvents } from './audit.js'
export default function AuditPage() {
  const { state, error } = useLedger()
  const [search, setSearch] = useState('')
  const [action, setAction] = useState('')
  const events = filterEvents(state?.events ?? [], { action, search })
  return <div className="space-y-6"><PageHeader eyebrow="Local sandbox" title="Audit activity" description="Read-only view of browser activity. Local storage is editable and is not a tamper-proof audit log." />
    {error && <p role="alert">{error}</p>}
    {state && <Card title="Activity history"><div className="ledger-form mb-5"><label>Search<input value={search} onChange={e => setSearch(e.target.value)} /></label><label>Action<select value={action} onChange={e => setAction(e.target.value)}><option value="">All actions</option>{[...new Set(state.events.map(e => e.action))].sort().map(a => <option key={a}>{a}</option>)}</select></label></div>
      {!events.length && <p>No matching activity.</p>}<ul className="divide-y divide-slate-800">{events.map(event => <li key={event.id} className="py-3"><p>{event.action}</p><p className="text-sm text-slate-400">{event.detail} · {new Date(event.at).toLocaleString('en-IN')}</p></li>)}</ul></Card>}
  </div>
}
