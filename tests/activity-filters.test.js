import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/ActivityFilters.jsx', import.meta.url),
  'utf8'
)

test('exports ActivityFilters component with all filter props', () => {
  assert.match(source, /export default function ActivityFilters/)
  for (const prop of ['search', 'onSearchChange', 'category', 'onCategoryChange', 'direction', 'onDirectionChange', 'status', 'onStatusChange', 'onClear', 'hasFilters']) {
    assert.match(source, new RegExp(`\\b${prop}\\b`))
  }
})

test('renders accessible activity search input', () => {
  assert.match(source, /sr-only">Search activity/)
  assert.match(source, /type="search"/)
  assert.match(source, /value=\{search\}/)
  assert.match(source, /onSearchChange\(event\.target\.value\)/)
  assert.match(source, /Search by name or reference/)
})

test('renders category filter options', () => {
  for (const value of ['all', 'Deposit', 'Withdrawal', 'Transfer']) {
    assert.ok(source.includes(`value="${value}"`))
  }
  assert.match(source, /Filter by category/)
})

test('renders money direction filter options', () => {
  for (const value of ['all', 'in', 'out']) {
    assert.ok(source.includes(`value="${value}"`))
  }
  assert.match(source, /Filter by money direction/)
})

test('renders sample status filter options', () => {
  for (const value of ['all', 'Demo', 'Sample pending', 'Sample declined']) {
    assert.ok(source.includes(`value="${value}"`))
  }
  assert.match(source, /Filter by sample status/)
})

test('connects each select to its controlled value and callback', () => {
  assert.match(source, /value=\{category\} onChange=\{\(event\) => onCategoryChange\(event\.target\.value\)\}/)
  assert.match(source, /value=\{direction\} onChange=\{\(event\) => onDirectionChange\(event\.target\.value\)\}/)
  assert.match(source, /value=\{status\} onChange=\{\(event\) => onStatusChange\(event\.target\.value\)\}/)
})

test('clear button invokes callback and disables when no filters exist', () => {
  assert.match(source, /onClick=\{onClear\}/)
  assert.match(source, /disabled=\{!hasFilters\}/)
  assert.match(source, />\s*Clear/)
})

test('uses accessible decorative search and clear icons', () => {
  assert.match(source, /import \{ Search, X \} from 'lucide-react'/)
  assert.match(source, /aria-hidden="true"/)
})

test('provides responsive filter layout and consistent field styling', () => {
  assert.match(source, /grid gap-3 md:grid-cols-2/)
  assert.match(source, /const fieldClass =/)
  assert.match(source, /className=\{fieldClass\}/)
})
