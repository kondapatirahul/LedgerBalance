import test from 'node:test'
import assert from 'node:assert/strict'
import { dashboardLinks } from '../src/features/dashboard/data/dashboardLinks.js'

test('provides exactly three dashboard quick links', () => {
  assert.equal(dashboardLinks.length, 3)
})

test('contains account, transaction and statement destinations', () => {
  assert.deepEqual(
    dashboardLinks.map((item) => item.to),
    ['/accounts', '/transactions', '/statements']
  )
})

test('each link has all required properties', () => {
  for (const item of dashboardLinks) {
    assert.ok(item.title)
    assert.ok(item.description)
    assert.ok(item.to)
    assert.ok(item.label)
    assert.ok(item.icon)
  }
})

test('uses unique navigation destinations', () => {
  const destinations = dashboardLinks.map((item) => item.to)
  assert.equal(new Set(destinations).size, destinations.length)
})

test('uses supported quick link icon identifiers', () => {
  assert.deepEqual(
    dashboardLinks.map((item) => item.icon),
    ['wallet', 'arrows', 'file']
  )
})

test('provides descriptive labels for each destination', () => {
  assert.deepEqual(
    dashboardLinks.map((item) => item.label),
    ['Open accounts', 'Open transactions', 'Open statements']
  )
})
