import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(
  new URL('../src/features/home/NotFoundPage.jsx', import.meta.url),
  'utf8'
)

test('imports Link from React Router', () => {
  assert.match(source, /import\s+\{\s*Link\s*\}\s+from\s+['"]react-router-dom['"]/)
})

test('exports NotFoundPage component', () => {
  assert.match(source, /export default function NotFoundPage/)
})

test('renders semantic main landmark', () => {
  assert.match(source, /<main\b/)
})

test('renders a page not found heading', () => {
  assert.match(source, /<h1[^>]*>Page not found<\/h1>/)
})

test('explains that the requested page does not exist', () => {
  assert.match(source, /The page you requested does not exist\./)
})

test('displays LedgerBalance branding', () => {
  assert.match(source, />LedgerBalance<\/p>/)
})

test('provides a return to overview link', () => {
  assert.match(source, /<Link\b/)
  assert.match(source, />Return to overview<\/Link>/)
})

test('return link navigates to the home route', () => {
  assert.match(source, /to=["']\/["']/)
})

test('uses responsive centered page layout', () => {
  assert.match(source, /min-h-screen/)
  assert.match(source, /place-items-center/)
})

test('uses the dark theme styling', () => {
  assert.match(source, /bg-slate-950/)
  assert.match(source, /text-slate-100/)
})
