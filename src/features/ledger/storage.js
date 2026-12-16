import { emptyLedger } from './accounts.js'
export const STORAGE_KEY = 'ledgerbalance.local.v1'
export function loadLedger(storage) {
  const raw = storage.getItem(STORAGE_KEY)
  if (raw === null) return emptyLedger()
  const value = JSON.parse(raw)
  if (value?.version !== 1 || !['accounts', 'entries', 'events'].every(key => Array.isArray(value[key]))) throw new Error('Local ledger data is invalid.')
  return value
}
export function saveLedger(storage, state) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state))
  return state
}
