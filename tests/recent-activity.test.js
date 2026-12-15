import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/RecentActivity.jsx', import.meta.url),
  'utf8'
)

test('exports RecentActivity component', () => {
  assert.match(source, /export default function RecentActivity/)
})

test('initializes all four filter states', () => {
  for (const state of ["useState\\(''\\)", "useState\\('all'\\)"]) {
    assert.ok(source.match(new RegExp(state)))
  }
  assert.match(source, /const \[search, setSearch\]/)
  assert.match(source, /const \[category, setCategory\]/)
  assert.match(source, /const \[direction, setDirection\]/)
  assert.match(source, /const \[status, setStatus\]/)
})

test('detects whether any filters are active', () => {
  assert.match(source, /Boolean\(search \|\| category !== 'all' \|\| direction !== 'all' \|\| status !== 'all'\)/)
})

test('normalizes search input before filtering', () => {
  assert.match(source, /search\.trim\(\)\.toLowerCase\(\)/)
})

test('searches across title, reference, account and category', () => {
  assert.match(source, /\[item\.title, item\.reference, item\.account, item\.category\]/)
  assert.match(source, /value\.toLowerCase\(\)\.includes\(query\)/)
})

test('filters by category, direction and status', () => {
  assert.match(source, /item\.category === category/)
  assert.match(source, /item\.direction === direction/)
  assert.match(source, /item\.status === status/)
})

test('combines all filter conditions', () => {
  assert.match(source, /return matchesSearch && matchesCategory && matchesDirection && matchesStatus/)
})

test('memoizes filtered activity based on filter states', () => {
  assert.match(source, /useMemo\(\(\) =>/)
  assert.match(source, /\[search, category, direction, status\]/)
})

test('clearFilters resets all filters to defaults', () => {
  assert.match(source, /function clearFilters\(\)/)
  for (const reset of ["setSearch\\(''\\)", "setCategory\\('all'\\)", "setDirection\\('all'\\)", "setStatus\\('all'\\)"]) {
    assert.match(source, new RegExp(reset))
  }
})

test('connects ActivityFilters to state and clear callback', () => {
  assert.match(source, /<ActivityFilters/)
  assert.match(source, /onSearchChange=\{setSearch\}/)
  assert.match(source, /onCategoryChange=\{setCategory\}/)
  assert.match(source, /onDirectionChange=\{setDirection\}/)
  assert.match(source, /onStatusChange=\{setStatus\}/)
  assert.match(source, /onClear=\{clearFilters\}/)
  assert.match(source, /hasFilters=\{hasFilters\}/)
})

test('renders activity count and accessible live updates', () => {
  assert.match(source, /aria-live="polite"/)
  assert.match(source, /Showing \{filteredActivity\.length\} of \{recentActivity\.length\} sample records/)
  assert.match(source, /These rows are not ledger postings/)
})

test('renders table when records exist and empty state otherwise', () => {
  assert.match(source, /filteredActivity\.length > 0/)
  assert.match(source, /aria-label="Recent transaction activity"/)
  assert.match(source, /No matching activity/)
  assert.match(source, /Try another search term or clear the filters/)
  assert.match(source, /onClick=\{clearFilters\}/)
})

test('renders category icons with fallback and status tones', () => {
  assert.match(source, /icons\[item\.category\] \?\? ArrowLeftRight/)
  assert.match(source, /statusTone\[item\.status\] \?\? 'neutral'/)
})

test('formats amounts according to money direction', () => {
  assert.match(source, /formatMoney\(item\.amount\)/)
  assert.match(source, /item\.direction === 'in' \? '\+'/)
})
