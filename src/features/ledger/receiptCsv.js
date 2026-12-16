import { cell } from './csv.js'
export function receiptCsv(receipt) {
  return [['Movement ID','Date','Type','Note','Account','Amount (INR)'], ...receipt.legs.map(leg => [receipt.id, receipt.at, receipt.kind, receipt.note, leg.account, leg.delta / 100])].map(row => row.map(cell).join(',')).join('\r\n')
}
