import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLedger,createAccount } from '../src/features/ledger/accounts.js'
import { postMovement } from '../src/features/ledger/postings.js'
import { encodeBackup,decodeBackup } from '../src/features/ledger/backup.js'
const at='2026-01-01T00:00:00Z'
function sample(){let s=createAccount(emptyLedger(),{name:'Wallet',type:'cash'},'a',at);s=createAccount(s,{name:'Bank',type:'bank'},'b',at);s=postMovement(s,{kind:'deposit',accountId:'a',amount:1000},'d',at);return postMovement(s,{kind:'transfer',accountId:'a',targetId:'b',amount:200},'t',at)}
test('backup preserves all records',()=>{const s=sample();assert.deepEqual(decodeBackup(encodeBackup(s)),s)})
test('rejects broken transfers and orphaned records',()=>{const s=sample();s.entries[2].delta=199;assert.throws(()=>encodeBackup(s));const orphan=sample();orphan.entries[0].accountId='missing';assert.throws(()=>encodeBackup(orphan))})
test('rejects invalid JSON and oversized input',()=>{assert.throws(()=>decodeBackup('{'));assert.throws(()=>decodeBackup(' '.repeat(5000001)));assert.throws(()=>decodeBackup('{}'))})
