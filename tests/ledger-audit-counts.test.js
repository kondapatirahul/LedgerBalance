import test from 'node:test'
import assert from 'node:assert/strict'
import {auditCounts} from '../src/features/ledger/auditCounts.js'
test('counts actions in alphabetical order',()=>assert.deepEqual(auditCounts([{action:'z'},{action:'a'},{action:'z'}]),[['a',1],['z',2]]))
test('empty activity has no counts',()=>assert.deepEqual(auditCounts([]),[]))
