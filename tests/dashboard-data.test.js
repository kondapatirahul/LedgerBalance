import test from 'node:test'
import assert from 'node:assert/strict'
import { dashboardMetrics, movementByMonth, recentActivity } from '../src/features/dashboard/data/dashboardData.js'

test('provides three dashboard metrics', () => {
  assert.equal(dashboardMetrics.length, 3)
  assert.deepEqual(dashboardMetrics.map(item => item.label), [
    'Total balance', 'Money in', 'Money out'
  ])
})

test('dashboard metrics contain valid values and details', () => {
  for (const metric of dashboardMetrics) {
    assert.equal(typeof metric.value, 'number')
    assert.ok(metric.change)
    assert.ok(metric.detail)
    assert.ok(['emerald', 'sky', 'violet'].includes(metric.tone))
  }
})

test('provides six months of movement data', () => {
  assert.deepEqual(movementByMonth.map(item => item.month),
    ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'])
})

test('movement rows contain non-negative incoming and outgoing values', () => {
  for (const row of movementByMonth) {
    assert.ok(row.incoming >= 0)
    assert.ok(row.outgoing >= 0)
  }
})

test('provides ten recent activity sample records', () => {
  assert.equal(recentActivity.length, 10)
  assert.ok(recentActivity.every(item => item.id.startsWith('demo-')))
})

test('recent activity IDs and references are unique', () => {
  assert.equal(new Set(recentActivity.map(item => item.id)).size, recentActivity.length)
  assert.equal(new Set(recentActivity.map(item => item.reference)).size, recentActivity.length)
})

test('activity records contain required fields and valid directions', () => {
  for (const item of recentActivity) {
    assert.ok(item.title)
    assert.ok(item.account)
    assert.ok(item.category)
    assert.ok(item.date)
    assert.equal(typeof item.amount, 'number')
    assert.ok(item.amount >= 0)
    assert.ok(['in', 'out'].includes(item.direction))
    assert.ok(item.status)
  }
})

test('sample activity includes incoming and outgoing entries', () => {
  assert.ok(recentActivity.some(item => item.direction === 'in'))
  assert.ok(recentActivity.some(item => item.direction === 'out'))
})
