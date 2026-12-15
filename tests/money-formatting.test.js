import test from 'node:test'
import assert from 'node:assert/strict'
import { formatMoney } from '../src/shared/utils/formatMoney.js'

test('formats positive amounts', () => {
  assert.match(formatMoney(1250), /1,250/)
})

test('formats zero amount', () => {
  assert.match(formatMoney(0), /0/)
})

test('formats negative amounts', () => {
  assert.match(formatMoney(-500), /500/)
})

test('formats numeric strings', () => {
  assert.match(formatMoney('250'), /250/)
})

test('returns fallback for invalid amount', () => {
  assert.equal(formatMoney('invalid'), '—')
})

test('returns fallback for infinite amount', () => {
  assert.equal(formatMoney(Infinity), '—')
})

test('supports explicit currency', () => {
  assert.match(formatMoney(100, 'USD'), /100/)
})
