import test from 'node:test'
import assert from 'node:assert/strict'
import {activityIndex} from '../src/features/ledger/activityIndex.js'
test('counts postings and finds latest timestamp',()=>{const m=activityIndex([{accountId:'a',at:'2026-02-01'},{accountId:'a',at:'2026-01-01'},{accountId:'b',at:'2026-03-01'}]);assert.deepEqual(m.get('a'),{count:2,last:'2026-02-01'});assert.equal(m.get('b').count,1);assert.equal(m.has('c'),false)})
