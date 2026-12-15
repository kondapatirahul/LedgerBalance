import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/DashboardDataNotice.jsx', import.meta.url),
  'utf8'
)

test('renders the data integrity notice card', () => {
  assert.match(source, /Data and integrity notice/)
  assert.match(source, /Understand these figures before reviewing the dashboard/)
})

test('displays demo environment warning badge', () => {
  assert.match(source, /tone="warning"/)
  assert.match(source, /Demo environment/)
})

test('provides an accessible notice role and label', () => {
  assert.match(source, /role="note"/)
  assert.match(source, /aria-label="Dashboard data integrity notice"/)
})

test('warns that no actual money movement occurs', () => {
  assert.match(source, /No actual money movement occurs/)
  assert.match(source, /must not be treated as/)
})

test('defines all three dashboard data facts', () => {
  assert.match(source, /fictional sample data/)
  assert.match(source, /No live account, authentication, or ledger service/)
  assert.match(source, /do not authorize or execute money movement/)
})

test('renders data facts as an accessible list', () => {
  assert.match(source, /aria-label="Dashboard data facts"/)
  assert.match(source, /dataFacts\.map/)
  assert.match(source, /<li key=\{fact\}/)
})

test('uses informational and warning icons accessibly', () => {
  assert.match(source, /ShieldAlert/)
  assert.match(source, /Info/)
  assert.match(source, /aria-hidden="true"/)
})
