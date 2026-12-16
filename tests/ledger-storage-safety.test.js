import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLedger,createAccount } from '../src/features/ledger/accounts.js'
import { loadLedger,saveLedger,STORAGE_KEY } from '../src/features/ledger/storage.js'
const at='2026-01-01T00:00:00Z'
test('invalid snapshot never overwrites existing data',()=>{const map=new Map([[STORAGE_KEY,JSON.stringify(emptyLedger())]]);const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};assert.throws(()=>saveLedger(storage,{...emptyLedger(),entries:[{id:'bad'}]}));assert.deepEqual(loadLedger(storage),emptyLedger())})
test('storage failures propagate without claiming success',()=>{assert.throws(()=>saveLedger({setItem(){throw new Error('Quota exceeded')}},emptyLedger()),/Quota exceeded/)})
test('account creation rejects reused event identity',()=>{const s={...emptyLedger(),events:[{id:'used'}]};assert.throws(()=>createAccount(s,{name:'Cash',type:'cash'},'used',at))})
