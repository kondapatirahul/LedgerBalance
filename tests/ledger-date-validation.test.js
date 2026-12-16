import test from 'node:test'
import assert from 'node:assert/strict'
import {validateDay} from '../src/features/ledger/recordDates.js'
import {filterEvents} from '../src/features/ledger/audit.js'
import {filterEntries} from '../src/features/ledger/entryFilters.js'
import {buildStatement} from '../src/features/ledger/statements.js'
test('accepts leap day and rejects impossible dates',()=>{validateDay('2024-02-29');validateDay('');assert.throws(()=>validateDay('2026-02-29'));assert.throws(()=>validateDay('2026-2-01'))})
test('all report filters reject invalid dates even without entries',()=>{assert.throws(()=>filterEvents([],{from:'bad'}));assert.throws(()=>filterEntries([],[],{to:'bad'}));assert.throws(()=>buildStatement({accounts:[{id:'a'}],entries:[]},'a','bad'))})
