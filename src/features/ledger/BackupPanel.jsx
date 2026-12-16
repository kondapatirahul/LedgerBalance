import {backupSummary} from './backupSummary.js'
import { useState, useRef } from 'react'
import { decodeBackup, downloadBackup } from './backup.js'
export default function BackupPanel({ state, apply }) {
  const [candidate,setCandidate]=useState(null),[error,setError]=useState('')
  const selection=useRef(0)
  const current=backupSummary(state), incoming=candidate?backupSummary(candidate):null
  async function select(e){const request=++selection.current;const file=e.target.files?.[0];setCandidate(null);setError('');if(!file)return;try{if(file.size>5_000_000)throw new Error('Backup is too large.');const decoded=decodeBackup(await file.text());if(request===selection.current)setCandidate(decoded)}catch(err){if(request===selection.current)setError(err.message)}finally{if(request===selection.current)e.target.value=''}}
  return <div className="space-y-3"><p className="text-slate-400">Backups contain all local sandbox records. Keep them private. Restoring replaces this browser’s existing ledger.</p><button className="ledger-action" onClick={()=>{try{downloadBackup(state);setError('')}catch(e){setError(e.message)}}}>Download JSON backup</button><label className="block">Select backup<input className="block" type="file" accept=".json,application/json" onChange={select}/></label>{error&&<p role="alert">{error}</p>}{candidate&&<div className="space-y-2"><p>Replace current workspace? </p><p>Current: {current.accounts} accounts, {current.entries} entries, {current.events} audit events.</p><p>Incoming: {incoming.accounts} accounts, {incoming.entries} entries, {incoming.events} audit events; {incoming.funded} nonzero balances.</p><button className="ledger-action" onClick={()=>{if(apply(()=>candidate))setCandidate(null)}}>Confirm replacement</button> <button className="ledger-action" onClick={()=>setCandidate(null)}>Cancel</button></div>}</div>
}
