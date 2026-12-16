import { validateLedger } from './validation.js'
import { emptyLedger } from './accounts.js'
export const STORAGE_KEY = 'ledgerbalance.local.v1'
export function loadLedger(storage) {
  const raw = storage.getItem(STORAGE_KEY)
  if (raw === null) return emptyLedger()
  const value = JSON.parse(raw)
  return validateLedger(value)
}
export function saveLedger(storage, state) {
  validateLedger(state)
  storage.setItem(STORAGE_KEY, JSON.stringify(state))
  return state
}
