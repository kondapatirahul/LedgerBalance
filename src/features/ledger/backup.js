import { validateLedger } from './validation.js'
export function encodeBackup(state) { return JSON.stringify(validateLedger(state),null,2) }
export function decodeBackup(text) {
  if(typeof text!=='string'||text.length>5_000_000) throw new Error('Backup exceeds the supported size.')
  let state
  try {state=JSON.parse(text)} catch {throw new Error('Backup is not valid JSON.')}
  return validateLedger(state)
}
export function downloadBackup(state) {
  const url=URL.createObjectURL(new Blob([encodeBackup(state)],{type:'application/json'}))
  const link=document.createElement('a');link.href=url;link.download='ledgerbalance-sandbox.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
