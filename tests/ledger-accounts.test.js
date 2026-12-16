import test from 'node:test'
import assert from 'node:assert/strict'
import { parseAmount, addAmount } from '../src/features/ledger/money.js'
import { emptyLedger, createAccount, accountBalance } from '../src/features/ledger/accounts.js'
test('parses exact paise without float multiplication', () => {
  assert.equal(parseAmount('0.29'), 29); assert.equal(parseAmount('12.5'), 1250)
  for (const value of ['1e3', '-1', '1.001', '', 'Infinity']) assert.throws(() => parseAmount(value))
  assert.throws(() => addAmount(Number.MAX_SAFE_INTEGER, 1))
})
test('creates zero-balance accounts without mutating prior state', () => {
  const empty = emptyLedger(); const next = createAccount(empty, { name: ' Cash ', type: 'cash' }, 'a', '2026-01-01')
  assert.equal(empty.accounts.length, 0); assert.equal(next.accounts[0].name, 'Cash'); assert.equal(accountBalance(next, 'a'), 0)
  assert.throws(() => createAccount(next, { name: 'cash', type: 'bank' }, 'b', '2026-01-01'))
  assert.throws(() => createAccount(next, { name: 'Other', type: 'invalid' }, 'b', '2026-01-01'))
})
