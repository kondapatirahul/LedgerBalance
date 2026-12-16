import test from 'node:test'
import assert from 'node:assert/strict'
import { utcDay } from '../src/features/ledger/recordDates.js'
import { emptyLedger,createAccount } from '../src/features/ledger/accounts.js'
import { postMovement } from '../src/features/ledger/postings.js'
import { validateLedger } from '../src/features/ledger/validation.js'
test('UTC day handles offsets',()=>assert.equal(utcDay('2026-02-01T01:00:00+05:30'),'2026-01-31'))
test('invalid record date is rejected',()=>assert.throws(()=>utcDay('bad')))
test('movement audit must match posting',()=>{const at='2026-01-01T00:00:00Z';const state=postMovement(createAccount(emptyLedger(),{name:'Wallet',type:'cash'},'a',at),{kind:'deposit',accountId:'a',amount:100},'m',at);assert.equal(validateLedger(state),state);state.events[1].action='movement.withdrawal';assert.throws(()=>validateLedger(state),/metadata/)})
