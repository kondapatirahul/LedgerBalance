import test from 'node:test'
import assert from 'node:assert/strict'
import {backupSummary} from '../src/features/ledger/backupSummary.js'
import {decodeBackup} from '../src/features/ledger/backup.js'
test('backup summary counts funded and active accounts',()=>assert.deepEqual(backupSummary({accounts:[{id:'a'},{id:'b',archived:true}],entries:[{accountId:'a',delta:10}],events:[]}),{accounts:2,active:1,entries:1,events:0,funded:1}))
test('backup limits UTF-8 bytes not character count',()=>assert.throws(()=>decodeBackup('₹'.repeat(1_700_000)),/size/))
