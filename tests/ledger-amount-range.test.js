import test from 'node:test'
import assert from 'node:assert/strict'
import {amountRange} from '../src/features/ledger/amountRange.js'
import {filterEntries} from '../src/features/ledger/entryFilters.js'
test('amount bounds include both signs and exact paise',()=>{const rows=[{delta:-150},{delta:150},{delta:151}];assert.deepEqual(filterEntries(rows,[],{min:'1.50',max:'1.50'}),rows.slice(0,2))})
test('rejects reversed and malformed ranges',()=>{assert.throws(()=>amountRange('2','1'));assert.throws(()=>amountRange('-1'));assert.throws(()=>amountRange('1.234'))})
