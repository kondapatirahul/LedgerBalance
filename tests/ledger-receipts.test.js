import test from 'node:test'
import assert from 'node:assert/strict'
import { movementReceipt } from '../src/features/ledger/receipts.js'
import { receiptCsv } from '../src/features/ledger/receiptCsv.js'
const entries=[{movementId:'m',accountId:'a',delta:-100,kind:'transfer',at:'2026-01-01',note:'=unsafe'},{movementId:'m',accountId:'b',delta:100,kind:'transfer',at:'2026-01-01',note:'=unsafe'}]
test('receipt retains both transfer legs',()=>{const r=movementReceipt(entries,[{id:'a',name:'Cash'}],'m');assert.deepEqual(r.legs,[{account:'Cash',delta:-100},{account:'b',delta:100}]);assert.ok(receiptCsv(r).includes("'=unsafe"))})
test('unknown movement is rejected',()=>assert.throws(()=>movementReceipt(entries,[],'missing')))
