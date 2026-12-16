import { useState } from 'react'
import { movementReceipt } from './receipts.js'
import { receiptCsv } from './receiptCsv.js'
import { downloadCsv } from './csv.js'
import { displayAmount } from './money.js'
export default function ReceiptPanel({ entries, accounts, matches }) {
  const [selected,setSelected]=useState('')
  const ids=[...new Set(matches.map(e=>e.movementId))]
  const receipt=ids.includes(selected)?movementReceipt(entries,accounts,selected):null
  return <section className="space-y-3"><label className="block">Movement receipt<select className="block max-w-full" value={receipt?selected:''} onChange={e=>setSelected(e.target.value)}><option value="">Choose movement</option>{ids.map(id=><option key={id}>{id}</option>)}</select></label>{receipt&&<><p>{receipt.kind} · {receipt.at}</p><p>{receipt.note}</p><ul>{receipt.legs.map((leg,i)=><li key={i}>{leg.account}: {displayAmount(leg.delta)}</li>)}</ul><button className="ledger-action" onClick={()=>downloadCsv(receiptCsv(receipt),'sandbox-receipt.csv')}>Download receipt</button></>}</section>
}
