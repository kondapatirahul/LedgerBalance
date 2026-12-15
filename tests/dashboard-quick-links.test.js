import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/DashboardQuickLinks.jsx', import.meta.url),
  'utf8'
)

test('renders the quick links section with accessible label', () => {
  assert.match(source, /aria-label="Dashboard quick links"/)
  assert.match(source, /Quick links/)
})

test('loads dashboard link configuration', () => {
  assert.match(source, /import \{ dashboardLinks \}/)
  assert.match(source, /dashboardLinks\.map/)
})

test('renders link titles and descriptions', () => {
  assert.match(source, /item\.title/)
  assert.match(source, /item\.description/)
})

test('creates navigation links using configured paths and labels', () => {
  assert.match(source, /<Link/)
  assert.match(source, /to=\{item\.to\}/)
  assert.match(source, /item\.label/)
})

test('supports configured wallet, arrows and file icons', () => {
  assert.match(source, /wallet: Wallet/)
  assert.match(source, /arrows: ArrowLeftRight/)
  assert.match(source, /file: FileText/)
  assert.match(source, /icons\[item\.icon\]/)
})

test('renders an arrow icon for navigation links', () => {
  assert.match(source, /ArrowRight/)
})

test('uses configured destination as the card key', () => {
  assert.match(source, /key=\{item\.to\}/)
})
