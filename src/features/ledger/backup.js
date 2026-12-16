import { validateLedger } from './validation.js'
const MAX_BYTES=5_000_000
function checkSize(text) {
  if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_BYTES) throw new Error('Backup exceeds the supported size.')
  return text
}
export function encodeBackup(state) { return checkSize(JSON.stringify(validateLedger(state),null,2)) }
export function decodeBackup(text) {
  checkSize(text)
  let state
  try {state=JSON.parse(text)} catch {throw new Error('Backup is not valid JSON.')}
  return validateLedger(state)
}
export function downloadBackup(state) {
  const url=URL.createObjectURL(new Blob([encodeBackup(state)],{type:'application/json'}))
  const link=document.createElement('a');link.href=url;link.download='ledgerbalance-sandbox.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
