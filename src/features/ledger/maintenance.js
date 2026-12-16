import { accountBalance } from './accounts.js'
function changeAccount(state, id, eventId, at, action, update) {
  const account = state.accounts.find(a => a.id === id)
  if (!account) throw new Error('Account not found.')
  if (!eventId || state.events.some(e => e.id === eventId)) throw new Error('Duplicate activity identifier.')
  const next = update(account)
  return { ...state, accounts: state.accounts.map(a => a.id === id ? next : a), events: [...state.events, { id: eventId, at, action, detail: next.name }] }
}
export function renameAccount(state, id, name, eventId, at) {
  const label = String(name ?? '').trim()
  if (!label || label.length > 80) throw new Error('Account name must contain 1–80 characters.')
  if (state.accounts.some(a => a.id !== id && a.name.toLowerCase() === label.toLowerCase())) throw new Error('Account name already exists.')
  return changeAccount(state, id, eventId, at, 'account.renamed', a => ({ ...a, name: label }))
}
export function setArchived(state, id, archived, eventId, at) {
  return changeAccount(state, id, eventId, at, archived ? 'account.archived' : 'account.restored', a => {
    if (Boolean(a.archived) === archived) throw new Error('Account already has this status.')
    if (archived && accountBalance(state, id) !== 0) throw new Error('Account balance must be zero before archiving.')
    return { ...a, archived }
  })
}
