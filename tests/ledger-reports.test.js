import test from 'node:test'
import assert from 'node:assert/strict'
import { buildStatement } from '../src/features/ledger/statements.js'
import { statementCsv } from '../src/features/ledger/csv.js'
import { filterEvents } from '../src/features/ledger/audit.js'
import { emptyLedger } from '../src/features/ledger/accounts.js'
import { loadLedger, saveLedger, STORAGE_KEY } from '../src/features/ledger/storage.js'
test('statement includes earlier activity in opening balance', () => {
 const state={accounts:[{id:'a'}],entries:[{accountId:'a',at:'2026-01-01',delta:1000},{accountId:'a',at:'2026-01-02',delta:-200,note:'=1+1',kind:'withdrawal'},{accountId:'a',at:'2026-01-03',delta:900}]}
 const result=buildStatement(state,'a','2026-01-02','2026-01-02'); assert.equal(result.opening,1000); assert.equal(result.closing,800); assert.equal(result.rows.length,1)
 assert.ok(statementCsv(result).includes("'=1+1")); assert.throws(()=>buildStatement(state,'a','2026-02-01','2026-01-01'))
})
test('audit filters without mutating event order',()=>{
 const events=[{action:'account.created',detail:'Cash'},{action:'movement.deposit',detail:'200 paise'}]; assert.deepEqual(filterEvents(events,{search:'CASH'}),[events[0]]); assert.deepEqual(filterEvents(events),[events[1],events[0]])
})
test('storage round trips and rejects invalid data',()=>{
 const map=new Map(); const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)}; assert.deepEqual(loadLedger(storage),emptyLedger()); saveLedger(storage,emptyLedger()); assert.deepEqual(loadLedger(storage),emptyLedger()); map.set(STORAGE_KEY,'{}'); assert.throws(()=>loadLedger(storage))
})
