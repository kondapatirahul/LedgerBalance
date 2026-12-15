import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/home/HomePage.jsx', import.meta.url),
  'utf8'
)

test('exports HomePage component', () => {
  assert.match(source, /export default function HomePage/)
})

test('initializes monthly summary period', () => {
  assert.match(source, /useState\('month'\)/)
  assert.match(source, /summaryPeriods\[period\]/)
})

test('renders application dashboard heading', () => {
  assert.match(source, /appConfig\.name/)
  assert.match(source, /title="Your financial overview\."/)
  assert.match(source, /financial overview/)
})

test('connects period selector to summary state', () => {
  assert.match(source, /<SummaryPeriodSelect value=\{period\} onChange=\{setPeriod\} \/>/)
})

test('renders metrics from selected summary', () => {
  assert.match(source, /selectedSummary\.metrics\.map/)
  assert.match(source, /<MetricCard key=\{metric\.label\} metric=\{metric\} \/>/)
  assert.match(source, /aria-label=\{`\$\{selectedSummary\.label\} financial summary`\}/)
})

test('renders account allocation and integrity status', () => {
  assert.match(source, /<AccountBalanceBreakdown \/>/)
  assert.match(source, /title="Integrity status"/)
  assert.match(source, /Financial operations are not enabled/)
})

test('provides account module navigation', () => {
  assert.match(source, /to="\/accounts"/)
  assert.match(source, /Explore account module/)
  assert.match(source, /ArrowRight/)
})

test('renders movement chart and summary note', () => {
  assert.match(source, /<MovementChart \/>/)
  assert.match(source, /title="Summary note"/)
  assert.match(source, /period selector changes/)
})

test('renders recent activity and quick links', () => {
  assert.match(source, /<RecentActivity \/>/)
  assert.match(source, /<DashboardQuickLinks \/>/)
})

test('renders dashboard data integrity notice', () => {
  assert.match(source, /<DashboardDataNotice \/>/)
  assert.match(source, /Demo data only/)
  assert.match(source, /static sample data/)
})

test('imports shared dashboard components and summary configuration', () => {
  for (const component of ['PageHeader', 'MetricCard', 'MovementChart', 'RecentActivity', 'AccountBalanceBreakdown', 'DashboardQuickLinks', 'DashboardDataNotice']) {
    assert.ok(source.includes(component), `${component} should be integrated`)
  }
  assert.match(source, /summaryData\.js/)
})
