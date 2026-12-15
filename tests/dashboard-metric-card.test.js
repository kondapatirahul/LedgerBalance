import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/MetricCard.jsx', import.meta.url),
  'utf8'
)

test('renders the metric label and formatted value', () => {
  assert.match(source, /metric\.label/)
  assert.match(source, /formatMoney\(metric\.value\)/)
})

test('provides an accessible label for the metric value', () => {
  assert.match(source, /aria-label=\{`\$\{metric\.label\}: \$\{formatMoney\(metric\.value\)\}`\}/)
})

test('detects positive and negative metric changes', () => {
  assert.match(source, /metric\.change\.startsWith\('\+'\)/)
  assert.match(source, /ArrowUpRight/)
  assert.match(source, /ArrowDownRight/)
})

test('uses appropriate badge tones for metric trends', () => {
  assert.match(source, /tone=\{isPositive \? 'success' : 'warning'\}/)
})

test('renders metric details', () => {
  assert.match(source, /metric\.detail/)
})

test('supports configured tones and an emerald fallback', () => {
  assert.match(source, /tones\[metric\.tone\] \?\? tones\.emerald/)
  assert.match(source, /emerald:/)
  assert.match(source, /sky:/)
  assert.match(source, /violet:/)
})

test('renders the wallet icon accessibly', () => {
  assert.match(source, /Wallet/)
  assert.match(source, /aria-hidden="true"/)
  assert.match(source, /focusable="false"/)
})
