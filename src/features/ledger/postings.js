import { accountBalance } from './accounts.js'
import { addAmount } from './money.js'
export function postMovement(state, { kind, accountId, targetId, amount, note = '' }, id, at) {
  if (!['deposit', 'withdrawal', 'transfer'].includes(kind)) throw new Error('Invalid movement type.')
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('Amount must be positive.')
  if (!id || state.events.some(event => event.id === id)) throw new Error('Duplicate movement identifier.')
  if (!state.accounts.some(account => account.id === accountId && !account.archived)) throw new Error('Choose a source account.')
  if (kind !== 'deposit' && accountBalance(state, accountId) < amount) throw new Error('Insufficient sandbox balance.')
  if (kind === 'transfer' && (targetId === accountId || !state.accounts.some(account => account.id === targetId && !account.archived))) throw new Error('Choose a different destination account.')
  const delta = kind === 'deposit' ? amount : -amount
  addAmount(accountBalance(state, accountId), delta)
  const common = { movementId: id, at, kind, note: String(note).trim().slice(0, 160) }
  const entries = [{ ...common, id: `${id}:1`, accountId, delta }]
  if (kind === 'transfer') {
    addAmount(accountBalance(state, targetId), amount)
    entries.push({ ...common, id: `${id}:2`, accountId: targetId, delta: amount })
  }
  return { ...state, entries: [...state.entries, ...entries], events: [...state.events, { id, at, action: `movement.${kind}`, detail: `${amount} paise` }] }
}
