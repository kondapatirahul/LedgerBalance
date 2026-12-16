import test from 'node:test'
import assert from 'node:assert/strict'
import { filterEntries } from '../src/features/ledger/entryFilters.js'
import { paginate } from '../src/features/ledger/pagination.js'
const accounts=[{id:'a',name:'Wallet'}], entries=[{accountId:'a',kind:'deposit',at:'2026-01-01',note:'Salary',movementId:'one'},{accountId:'a',kind:'withdrawal',at:'2026-02-01',note:'Food',movementId:'two'}]
test('search matches names and notes',()=>{assert.equal(filterEntries(entries,accounts,{search:'wallet'}).length,2);assert.deepEqual(filterEntries(entries,accounts,{search:'FOOD'}),[entries[1]])})
test('filters combine and dates validate',()=>{assert.deepEqual(filterEntries(entries,accounts,{kind:'deposit',from:'2026-02-01'}),[]);assert.throws(()=>filterEntries(entries,accounts,{from:'2026-02-01',to:'2026-01-01'}))})
test('pagination clamps out of bounds',()=>{assert.deepEqual(paginate(entries,99,1),{current:2,pages:2,total:2,rows:[entries[1]]});assert.equal(paginate([],0).pages,1);assert.throws(()=>paginate(entries,1,0))})
