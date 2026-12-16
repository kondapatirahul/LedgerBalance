import test from 'node:test'
import assert from 'node:assert/strict'
import { monthlyFlow } from '../src/features/ledger/monthlyFlow.js'
import { flowCsv } from '../src/features/ledger/flowCsv.js'
test('cash flow excludes transfers and groups UTC months',()=>{const rows=monthlyFlow([{kind:'deposit',delta:500,at:'2026-02-01T00:00:00Z'},{kind:'withdrawal',delta:-200,at:'2026-02-02T00:00:00Z'},{kind:'transfer',delta:900,at:'2026-03-01T00:00:00Z'}]);assert.deepEqual(rows,[{month:'2026-02',inflow:500,outflow:200,net:300}]);assert.ok(flowCsv(rows).includes('"2026-02","5","2","3"'))})
test('empty ledger yields no monthly rows',()=>assert.deepEqual(monthlyFlow([]),[]))
