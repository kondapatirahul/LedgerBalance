import test from 'node:test'
import assert from 'node:assert/strict'
import {balanceHistory} from '../src/features/ledger/balanceHistory.js'
test('balance extremes include opening balance',()=>assert.deepEqual(balanceHistory({opening:100,closing:50,rows:[{balance:200},{balance:50}]}),{low:50,high:200,change:'decreased'}))
test('empty statements preserve opening balance',()=>assert.deepEqual(balanceHistory({opening:10,closing:10,rows:[]}),{low:10,high:10,change:'unchanged'}))
