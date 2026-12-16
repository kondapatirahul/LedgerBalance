import test from 'node:test'
import assert from 'node:assert/strict'
import { filterEvents } from '../src/features/ledger/audit.js'
import { auditCsv } from '../src/features/ledger/auditCsv.js'
const events=[{id:'1',at:'2026-01-01',action:'created',detail:'=unsafe'},{id:'2',at:'2026-02-01',action:'created',detail:'ok'}]
test('audit export uses matching dates and escapes formulas',()=>{const rows=filterEvents(events,{to:'2026-01-31'});assert.equal(rows.length,1);assert.ok(auditCsv(rows).includes("'=unsafe"));assert.ok(!auditCsv(rows).includes('2026-02-01'))})
test('audit rejects reversed date range',()=>assert.throws(()=>filterEvents(events,{from:'2026-02-01',to:'2026-01-01'})))
