import test from 'node:test'
import assert from 'node:assert/strict'
import { statementTotals } from '../src/features/ledger/statementTotals.js'
import { utcRange } from '../src/features/ledger/dateRanges.js'
test('totals reconcile credits and debits',()=>{assert.deepEqual(statementTotals({opening:100,closing:125,rows:[{delta:50},{delta:-25}]}),{credits:50,debits:25,net:25,count:2,reconciled:true});assert.equal(statementTotals({opening:100,closing:1,rows:[]}).reconciled,false)})
test('UTC shortcuts handle month boundaries',()=>{const now=new Date('2026-03-02T01:00:00Z');assert.deepEqual(utcRange('week',now),{from:'2026-02-24',to:'2026-03-02'});assert.deepEqual(utcRange('month',now),{from:'2026-03-01',to:'2026-03-02'});assert.throws(()=>utcRange('bad',now))})
