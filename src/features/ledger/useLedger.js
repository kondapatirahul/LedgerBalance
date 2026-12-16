import { useState } from 'react'
import { loadLedger, saveLedger } from './storage.js'
export function useLedger() {
  const [snapshot, setSnapshot] = useState(() => {
    try { return { state: loadLedger(window.localStorage), error: '' } }
    catch { return { state: null, error: 'Local data could not be loaded. Existing data has not been overwritten.' } }
  })
  function apply(operation) {
    try {
      const current = loadLedger(window.localStorage)
      const state = operation(current)
      saveLedger(window.localStorage, state)
      setSnapshot({ state, error: '' })
      return true
    } catch (error) {
      setSnapshot(previous => ({ ...previous, error: error.message }))
      return false
    }
  }
  return { ...snapshot, apply }
}
