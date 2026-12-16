import test from 'node:test'
import assert from 'node:assert/strict'
import {sortEntries} from '../src/features/ledger/entrySort.js'
const rows=[{at:'2026-01-01',delta:-500},{at:'2026-02-01',delta:100}]
test('sorts by magnitude without mutating entries',()=>{assert.equal(sortEntries(rows,'smallest')[0],rows[1]);assert.equal(sortEntries(rows,'largest')[0],rows[0]);assert.equal(rows[0].delta,-500)})
test('sorts by date in both directions',()=>{assert.equal(sortEntries(rows)[0],rows[1]);assert.equal(sortEntries(rows,'oldest')[0],rows[0]);assert.throws(()=>sortEntries(rows,'constructor'))})
