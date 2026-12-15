import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/MovementChart.jsx', import.meta.url),
  'utf8'
)

test('renders the money movement chart card', () => {
  assert.match(source, /title="Money movement"/)
  assert.match(source, /not connected to a live ledger/)
})

test('initializes six-month range and both visible series', () => {
  assert.match(source, /useState\('6'\)/)
  assert.match(source, /incoming: true, outgoing: true/)
})

test('filters movement rows based on selected range', () => {
  assert.match(source, /movementByMonth\.slice\(-Number\(range\)\)/)
})

test('calculates summary and chart scale from selected rows', () => {
  assert.match(source, /getChartSummary\(rows\)/)
  assert.match(source, /Math\.max\(10/)
  assert.match(source, /Math\.ceil\(maxValue \/ 20\) \* 20/)
})

test('prevents hiding both chart series simultaneously', () => {
  assert.match(source, /function toggleSeries\(key\)/)
  assert.match(source, /if \(!next\.incoming && !next\.outgoing\) return current/)
})

test('connects chart controls to range and series state', () => {
  assert.match(source, /range=\{range\}/)
  assert.match(source, /onRangeChange=\{setRange\}/)
  assert.match(source, /visibleSeries=\{visibleSeries\}/)
  assert.match(source, /onSeriesChange=\{toggleSeries\}/)
})

test('renders accessible SVG chart with a descriptive label', () => {
  assert.match(source, /<svg/)
  assert.match(source, /role="img"/)
  assert.match(source, /aria-label=\{`Sample money movement chart/)
})

test('renders incoming and outgoing series conditionally', () => {
  assert.match(source, /visibleSeries\.incoming/)
  assert.match(source, /visibleSeries\.outgoing/)
  assert.match(source, /linePoints\('incoming'\)/)
  assert.match(source, /linePoints\('outgoing'\)/)
})

test('discloses that chart values are sample figures', () => {
  assert.match(source, /Values are sample figures shown in thousands of rupees/)
  assert.match(source, /does not change any account balance or ledger record/)
})
