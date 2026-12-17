import { useState } from 'react'
import { parseAmount } from './money.js'
import { postMovement } from './postings.js'
export default function MovementForm({ accounts, apply }) {
  const [kind, setKind] = useState('deposit')
  const [accountId, setAccountId] = useState('')
  const [targetId, setTargetId] = useState('')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  function submit(event) {
    event.preventDefault()
    if (apply(state => postMovement(state, { kind, accountId, targetId, amount: parseAmount(amount), note }, crypto.randomUUID(), new Date().toISOString()))) {
      setAmount(''); setNote('')
    }
  }
  return <form className="ledger-form" onSubmit={submit}>
    <label>Movement<select value={kind} onChange={e => setKind(e.target.value)}><option value="deposit">Deposit</option><option value="withdrawal">Withdrawal</option><option value="transfer">Transfer</option></select></label>
    <label>Account<select required value={accountId} onChange={e => setAccountId(e.target.value)}><option value="">Choose account</option>{accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
    {kind === 'transfer' && <label>Destination<select required value={targetId} onChange={e => setTargetId(e.target.value)}><option value="">Choose destination</option>{accounts.filter(a => a.id !== accountId).map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>}
    <label>Amount (INR)<input required inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} /></label>
    <label>Note<input maxLength={160} value={note} onChange={e => setNote(e.target.value)} aria-describedby="movement-note-count" /></label>
    <p id="movement-note-count" className="text-xs text-slate-400" aria-live="polite">{note.length}/160 characters</p>
    <button>Record sandbox movement</button>
  </form>
}
