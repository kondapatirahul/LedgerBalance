import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/AccountBalanceBreakdown.jsx', import.meta.url),
  'utf8'
)

test('renders the account balance breakdown card', () => {
  assert.match(source, /title="Balance by account"/)
  assert.match(source, /Sample balance allocation across demo accounts/)
})

test('uses account breakdown data and money formatter', () => {
  assert.match(source, /accountBalanceBreakdown\.map/)
  assert.match(source, /formatMoney\(account\.balance\)/)
})

test('renders account names, references and percentage shares', () => {
  assert.match(source, /account\.name/)
  assert.match(source, /account\.reference/)
  assert.match(source, /account\.share/)
})

test('provides accessible progress bars', () => {
  assert.match(source, /role="progressbar"/)
  assert.match(source, /aria-label=/)
  assert.match(source, /aria-valuemin=\{0\}/)
  assert.match(source, /aria-valuemax=\{100\}/)
  assert.match(source, /aria-valuenow=/)
})

test('renders account allocation using its configured tone', () => {
  assert.match(source, /account\.tone/)
  assert.match(source, /style=\{\{ width: `\$\{account\.share\}%` \}\}/)
})

test('discloses that displayed account data is fictional', () => {
  assert.match(source, /fictional sample data/)
})
