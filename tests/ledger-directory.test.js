import test from 'node:test'
import assert from 'node:assert/strict'
import {accountDirectory} from '../src/features/ledger/accountDirectory.js'
const accounts=[{name:'Travel Cash',type:'cash'},{name:'Old Bank',type:'bank',archived:true}]
test('directory combines case insensitive search and status',()=>assert.deepEqual(accountDirectory(accounts,{search:' CASH ',status:'active'}),[accounts[0]]))
test('directory filters archived accounts and type',()=>{assert.deepEqual(accountDirectory(accounts,{status:'archived'}),[accounts[1]]);assert.deepEqual(accountDirectory(accounts,{type:'cash',status:'archived'}),[])})
