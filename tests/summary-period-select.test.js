import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/SummaryPeriodSelect.jsx', import.meta.url),
  'utf8'
)

test('renders the summary period label', () => {
  assert.match(source, /Summary period/)
})

test('uses the controlled value prop', () => {
  assert.match(source, /value=\{value\}/)
})

test('notifies parent when the selected period changes', () => {
  assert.match(source, /onChange=\{\(event\) => onChange\(event\.target\.value\)\}/)
})

test('provides an accessible select label', () => {
  assert.match(source, /aria-label="Financial summary period"/)
})

test('provides month, quarter and year options', () => {
  assert.match(source, /value="month"/)
  assert.match(source, /This month/)
  assert.match(source, /value="quarter"/)
  assert.match(source, /This quarter/)
  assert.match(source, /value="year"/)
  assert.match(source, /This year/)
})

test('renders a semantic label and select control', () => {
  assert.match(source, /<label/)
  assert.match(source, /<select/)
  assert.match(source, /<\/select>/)
  assert.match(source, /<\/label>/)
})
