import EntrySort from './EntrySort.jsx'
import { sortEntries } from './entrySort.js'
import { useState } from 'react'
import ReceiptPanel from './ReceiptPanel.jsx'
import EntryTable from './EntryTable.jsx'
import { filterEntries } from './entryFilters.js'
import { paginate } from './pagination.js'
const initial = { search:'', accountId:'', kind:'', from:'', to:'' }
export default function EntryBrowser({ entries, accounts }) {
  const [filters,setFilters]=useState(initial)
  const [page,setPage]=useState(1)
  const [order,setOrder]=useState('recent')
  function update(key,value){setFilters(f=>({...f,[key]:value}));setPage(1)}
  let issue='', filtered=[]
  try { filtered=filterEntries([...entries].reverse(),accounts,filters) } catch(e){issue=e.message}
  const result=paginate(sortEntries(filtered,order),page)
  return <div className="space-y-4"><div className="ledger-form">
    <label>Search<input value={filters.search} onChange={e=>update('search',e.target.value)} /></label>
    <label>Account<select value={filters.accountId} onChange={e=>update('accountId',e.target.value)}><option value="">All accounts</option>{accounts.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
    <label>Type<select value={filters.kind} onChange={e=>update('kind',e.target.value)}><option value="">All types</option>{['deposit','withdrawal','transfer'].map(k=><option key={k}>{k}</option>)}</select></label>
    {['from','to'].map(key=><label key={key}>{key}<input type="date" value={filters[key]} onChange={e=>update(key,e.target.value)} /></label>)}
    <EntrySort value={order} onChange={value=>{setOrder(value);setPage(1)}}/><button onClick={()=>{setFilters(initial);setOrder('recent');setPage(1)}}>Clear filters</button></div>
    {issue && <p role="alert">{issue}</p>}<p>{result.total} matching entries</p><EntryTable entries={result.rows} accounts={accounts}/><ReceiptPanel entries={entries} accounts={accounts} matches={result.rows}/>
    <div className="flex items-center gap-4"><button className="ledger-action" disabled={result.current===1} onClick={()=>setPage(result.current-1)}>Previous</button><span>Page {result.current} of {result.pages}</span><button className="ledger-action" disabled={result.current===result.pages} onClick={()=>setPage(result.current+1)}>Next</button></div></div>
}
