import { useEffect, useState } from 'react'
import { loadLedger, saveLedger, STORAGE_KEY } from './storage.js'
export function useLedger() {
  const [snapshot, setSnapshot] = useState(() => {
    try { return { state: loadLedger(window.localStorage), error: '' } }
    catch { return { state: null, error: 'Local data could not be loaded. Existing data has not been overwritten.' } }
  })
  useEffect(() => {
    function refresh(event) {
      if (event.key !== STORAGE_KEY && event.key !== null) return
      try { setSnapshot({ state: loadLedger(window.localStorage), error: '' }) }
      catch { setSnapshot({ state: null, error: 'Local data changed but could not be loaded.' }) }
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])
  function apply(operation) {
    try {
      const current = loadLedger(window.localStorage)
      const state = operation(current)
      saveLedger(window.localStorage, state)
      setSnapshot({ state, error: '' })
      return true
    } catch (error) {
      setSnapshot(previous => ({ ...previous, error: error instanceof Error ? error.message : 'Local operation failed.' }))
      return false
    }
  }
  return { ...snapshot, apply }
}
