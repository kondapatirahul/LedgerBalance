import test from 'node:test'
import assert from 'node:assert/strict'
import { summaryPeriods, accountBalanceBreakdown } from '../src/features/dashboard/data/summaryData.js'

test('provides month, quarter and year summary periods', () => {
  assert.deepEqual(Object.keys(summaryPeriods), ['month', 'quarter', 'year'])
})

test('each period has a label and three metrics', () => {
  for (const period of Object.values(summaryPeriods)) {
    assert.ok(period.label)
    assert.equal(period.metrics.length, 3)
  }
})

test('each metric contains required fields and numeric value', () => {
  for (const period of Object.values(summaryPeriods)) {
    for (const metric of period.metrics) {
      assert.ok(metric.label)
      assert.equal(typeof metric.value, 'number')
      assert.ok(metric.change)
      assert.ok(metric.detail)
      assert.ok(metric.tone)
    }
  }
})

test('account breakdown contains unique account IDs', () => {
  const ids = accountBalanceBreakdown.map(account => account.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('account breakdown has valid balances and shares', () => {
  for (const account of accountBalanceBreakdown) {
    assert.ok(account.name)
    assert.equal(typeof account.balance, 'number')
    assert.ok(account.balance >= 0)
    assert.ok(account.share >= 0 && account.share <= 100)
  }
})

test('account shares total approximately 100 percent', () => {
  const totalShare = accountBalanceBreakdown.reduce((sum, account) => sum + account.share, 0)
  assert.ok(Math.abs(totalShare - 100) < 0.01)
})
