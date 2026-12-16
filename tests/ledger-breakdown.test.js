import test from 'node:test'
import assert from 'node:assert/strict'
import { accountBreakdown } from '../src/features/ledger/accountBreakdown.js'
import { balanceIndex } from '../src/features/ledger/balanceIndex.js'
test('groups active and archived accounts',()=>assert.deepEqual(accountBreakdown({accounts:[{id:'a',type:'cash'},{id:'b',type:'cash',archived:true}],entries:[{accountId:'a',delta:500}]}),[{type:'cash',active:1,archived:1,balance:500}]))
test('index sums multiple entries',()=>assert.equal(balanceIndex([{accountId:'a',delta:10},{accountId:'a',delta:-2}]).get('a'),8))
