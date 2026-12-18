import { useState, useRef } from 'react'
import PageHeader from '../../shared/components/PageHeader.jsx'
import Card from '../../shared/components/Card.jsx'
import { useLedger } from '../ledger/useLedger.js'
import { downloadCsv } from '../ledger/csv.js'
import { importStatement, statementTemplate } from './statementImport.js'
import { reconcileStatement } from './reconcile.js'
import ReconciliationResults from './ReconciliationResults.jsx'

export default function ReconciliationPage() {
  const { state, error } = useLedger()
  const [account, setAccount] = useState('')
  const [rows, setRows] = useState([])
  const [issue, setIssue] = useState('')
  const [filename, setFilename] = useState('')
  const request = useRef(0)
  async function select(event) {
    const token = ++request.current
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setRows([])
    setIssue('')
    setFilename('')
    try {
      if (file.size > 2_000_000) throw new Error('File is too large.')
      const imported = importStatement(await file.text())
      if (token === request.current) {
        setRows(imported)
        setFilename(file.name)
      }
    } catch (e) {
      if (token === request.current) setIssue(e.message)
    }
  }
  let result
  let comparisonError = ''
  if (state && state.accounts.some(a => a.id === account) && rows.length) {
    try {
      result = reconcileStatement(state.entries, rows, account)
    } catch (e) {
      comparisonError = e.message
    }
  }
  return <div className="space-y-6">
    <PageHeader eyebrow="Local sandbox" title="Reconciliation" description="Compare a fictional statement CSV with locally recorded account entries without changing your ledger."/>
    {(error || issue || comparisonError) && <p role="alert" className="text-rose-300">{error || issue || comparisonError}</p>}
    {state && <Card title="Compare statement">
      <p className="mb-4 text-sm text-slate-400">Only use fictional data. Files are read in your browser and not uploaded.</p>
      <div className="ledger-form">
        <label>Account<select value={account} onChange={e=>setAccount(e.target.value)}>
          <option value="">Choose account</option>
          {state.accounts.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
        </select></label>
        <label>Statement CSV<input type="file" accept=".csv,text/csv" onChange={select}/></label>
        <button type="button" onClick={()=>downloadCsv(statementTemplate,'sandbox-import-template.csv')}>Download template</button>
      </div>
      {filename && <p className="mt-4">{filename}: {rows.length} imported records. <button className="ledger-action" onClick={()=>{request.current++;setRows([]);setFilename('')}}>Clear import</button></p>}
    </Card>}
    {result && <ReconciliationResults result={result}/>}
  </div>
}
