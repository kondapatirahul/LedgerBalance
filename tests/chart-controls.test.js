import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/dashboard/components/ChartControls.jsx', import.meta.url),
  'utf8'
)

test('exports ChartControls component with required props', () => {
  assert.match(source, /export default function ChartControls/)
  for (const prop of ['range', 'onRangeChange', 'visibleSeries', 'onSeriesChange']) {
    assert.match(source, new RegExp(`\\b${prop}\\b`))
  }
})

test('imports chart ranges and series configuration', () => {
  assert.match(source, /import \{ chartRanges, chartSeries \} from '\.\.\/data\/chartConfig\.js'/)
})

test('renders accessible chart series visibility group', () => {
  assert.match(source, /role="group"/)
  assert.match(source, /aria-label="Chart series visibility"/)
})

test('creates a toggle button for each configured chart series', () => {
  assert.match(source, /Object\.entries\(chartSeries\)\.map/)
  assert.match(source, /key=\{key\}/)
  assert.match(source, /aria-pressed=\{active\}/)
})

test('passes selected series key to change callback', () => {
  assert.match(source, /onClick=\{\(\) => onSeriesChange\(key\)\}/)
})

test('visually distinguishes active and inactive series', () => {
  assert.match(source, /opacity: active \? 1 : 0\.35/)
  assert.match(source, /active \? 'border-slate-700/)
})

test('renders accessible time period selector', () => {
  assert.match(source, /<span>Time period<\/span>/)
  assert.match(source, /value=\{range\}/)
  assert.match(source, /onRangeChange\(event\.target\.value\)/)
})

test('renders options from configured chart ranges', () => {
  assert.match(source, /chartRanges\.map/)
  assert.match(source, /key=\{option\.value\}/)
  assert.match(source, /value=\{option\.value\}/)
  assert.match(source, /\{option\.label\}/)
})

test('uses configured series labels and colors', () => {
  assert.match(source, /\{series\.label\}/)
  assert.match(source, /backgroundColor: series\.color/)
})
