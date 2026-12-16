import test from 'node:test'
import assert from 'node:assert/strict'
import {entriesCsv} from '../src/features/ledger/entriesCsv.js'
import {entrySummary} from '../src/features/ledger/entrySummary.js'
const rows=[{accountId:'a',delta:500,note:'=unsafe'},{accountId:'b',delta:-200}]
test('export escapes formulas and keeps signed numeric amounts',()=>{const csv=entriesCsv(rows,[{id:'a',name:'Wallet'}]);assert.ok(csv.includes('Wallet'));assert.ok(csv.includes("'=unsafe"));assert.ok(csv.includes('"-2"'))})
test('summarizes credits and debits separately',()=>assert.deepEqual(entrySummary(rows),{credits:500,debits:200,net:300}))
