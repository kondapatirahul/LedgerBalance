import { addAmount } from './money.js'
export const emptyLedger = () => ({ version: 1, accounts: [], entries: [], events: [] })
export function createAccount(state, { name, type }, id, at) {
  const label = String(name ?? '').trim()
  if (!label || label.length > 80) throw new Error('Account name must contain 1–80 characters.')
  if (!['cash', 'bank', 'savings'].includes(type)) throw new Error('Choose a valid account type.')
  if (!id || state.events.some(e => e.id === id) || state.accounts.some(a => a.id === id)) throw new Error('Duplicate account identifier.')
  if (state.accounts.some(a => a.name.toLowerCase() === label.toLowerCase())) throw new Error('Account name already exists.')
  return { ...state, accounts: [...state.accounts, { id, name: label, type, createdAt: at }], events: [...state.events, { id, at, action: 'account.created', detail: label }] }
}
export function accountBalance(state, id) {
  return state.entries.reduce((balance, entry) => entry.accountId === id ? addAmount(balance, entry.delta) : balance, 0)
}
