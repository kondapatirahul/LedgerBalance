import test from 'node:test'
import assert from 'node:assert/strict'
import { chartRanges, chartSeries, getChartSummary } from '../src/features/dashboard/data/chartConfig.js'

test('provides three-month and six-month chart ranges', () => {
  assert.deepEqual(chartRanges, [
    { value: '3', label: 'Previous 3 months' },
    { value: '6', label: 'Previous 6 months' },
  ])
})

test('defines incoming and outgoing chart series', () => {
  assert.equal(chartSeries.incoming.label, 'Incoming money')
  assert.equal(chartSeries.outgoing.label, 'Money out')
  assert.ok(chartSeries.incoming.color)
  assert.ok(chartSeries.outgoing.color)
})

test('calculates incoming and outgoing totals', () => {
  const result = getChartSummary([
    { incoming: 1000, outgoing: 400 },
    { incoming: 2500, outgoing: 900 },
  ])
  assert.deepEqual(result, { incoming: 3500, outgoing: 1300 })
})

test('returns zero totals for empty rows', () => {
  assert.deepEqual(getChartSummary([]), { incoming: 0, outgoing: 0 })
})

test('handles a single row', () => {
  assert.deepEqual(
    getChartSummary([{ incoming: 500, outgoing: 200 }]),
    { incoming: 500, outgoing: 200 }
  )
})

test('does not mutate the input rows', () => {
  const rows = [{ incoming: 100, outgoing: 50 }]
  const original = structuredClone(rows)
  getChartSummary(rows)
  assert.deepEqual(rows, original)
})
