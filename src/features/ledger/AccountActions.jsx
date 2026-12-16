import { useState } from 'react'
import { renameAccount, setArchived } from './maintenance.js'
export default function AccountActions({ account, apply }) {
  const [name, setName] = useState(account.name)
  const stamp = () => [crypto.randomUUID(), new Date().toISOString()]
  return <div className="mt-4 space-y-3"><form className="ledger-form" onSubmit={e => { e.preventDefault(); apply(s => renameAccount(s, account.id, name, ...stamp())) }}>
    <label>Rename account<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} /></label><button>Save name</button></form>
    <button className="ledger-action" onClick={() => apply(s => setArchived(s, account.id, !account.archived, ...stamp()))}>{account.archived ? 'Restore account' : 'Archive empty account'}</button>
    {account.archived && <p className="text-slate-400">Archived · history retained</p>}</div>
}
