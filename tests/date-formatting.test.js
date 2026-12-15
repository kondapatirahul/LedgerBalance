import test from 'node:test'
import assert from 'node:assert/strict'
import { formatDate } from '../src/shared/utils/formatDate.js'

test('formats valid date strings', () => {
  assert.notEqual(formatDate('2026-12-15'), '—')
})

test('formats Date objects', () => {
  assert.notEqual(formatDate(new Date('2026-01-01')), '—')
})

test('returns fallback for invalid dates', () => {
  assert.equal(formatDate('invalid-date'), '—')
})

test('returns fallback for empty input', () => {
  assert.equal(formatDate(''), '—')
})

test('supports custom formatting options', () => {
  assert.notEqual(formatDate('2026-12-15', { year: 'numeric' }), '—')
})

test('formats timestamp values', () => {
  assert.notEqual(formatDate(1765756800000), '—')
})
