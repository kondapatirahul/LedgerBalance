import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLedger, createAccount } from '../src/features/ledger/accounts.js'
import { renameAccount, setArchived } from '../src/features/ledger/maintenance.js'
import { postMovement } from '../src/features/ledger/postings.js'
const at='2026-01-01T00:00:00.000Z'
const initial=()=>createAccount(emptyLedger(),{name:'Cash',type:'cash'},'a',at)
test('rename preserves identity and history',()=>{const s=initial();const next=renameAccount(s,'a','Wallet','r',at);assert.equal(next.accounts[0].id,'a');assert.equal(next.accounts[0].name,'Wallet');assert.equal(s.accounts[0].name,'Cash');assert.equal(next.events[1].action,'account.renamed')})
test('archive blocks posting until restored',()=>{const s=setArchived(initial(),'a',true,'r',at);const movement={kind:'deposit',accountId:'a',amount:100};assert.throws(()=>postMovement(s,movement,'m',at));assert.equal(postMovement(setArchived(s,'a',false,'u',at),movement,'m',at).entries.length,1)})
test('nonzero accounts cannot be archived',()=>{const s=postMovement(initial(),{kind:'deposit',accountId:'a',amount:100},'m',at);assert.throws(()=>setArchived(s,'a',true,'r',at))})
