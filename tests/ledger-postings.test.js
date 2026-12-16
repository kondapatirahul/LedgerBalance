import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLedger, createAccount, accountBalance } from '../src/features/ledger/accounts.js'
import { postMovement } from '../src/features/ledger/postings.js'
import { summarizeLedger } from '../src/features/ledger/overview.js'
const at = '2026-01-01T00:00:00Z'
function fixture() { let state = emptyLedger(); for (const id of ['a','b']) state = createAccount(state, { name: id, type: 'bank' }, id, at); return postMovement(state, { kind:'deposit', accountId:'a', amount:1000 }, 'deposit', at) }
test('transfer preserves total and records equal opposite legs', () => {
  const initial = fixture(); const next = postMovement(initial, { kind:'transfer', accountId:'a', targetId:'b', amount:300 }, 'transfer', at)
  assert.equal(accountBalance(next,'a'),700); assert.equal(accountBalance(next,'b'),300); assert.equal(initial.entries.length,1)
  assert.equal(next.entries.slice(-2).reduce((sum,e)=>sum+e.delta,0),0)
  assert.deepEqual(summarizeLedger(next),{balance:1000,deposits:1000,withdrawals:0,accounts:2})
})
test('rejects overdrafts, self transfers and repeated movement IDs', () => {
  const state=fixture(); for(const request of [{kind:'withdrawal',amount:1001},{kind:'transfer',targetId:'a',amount:10},{kind:'deposit',amount:0}]) assert.throws(()=>postMovement(state,{accountId:'a',...request},'new',at))
  assert.throws(()=>postMovement(state,{kind:'deposit',accountId:'a',amount:1},'deposit',at)); assert.equal(state.entries.length,1)
})
test('withdrawals reduce balance and are counted once', () => {
  const state=postMovement(fixture(),{kind:'withdrawal',accountId:'a',amount:250},'withdrawal',at)
  assert.equal(accountBalance(state,'a'),750); assert.equal(summarizeLedger(state).withdrawals,250)
})
