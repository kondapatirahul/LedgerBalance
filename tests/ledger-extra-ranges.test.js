import test from 'node:test'
import assert from 'node:assert/strict'
import {utcRange} from '../src/features/ledger/dateRanges.js'
test('previous month crosses year boundary',()=>assert.deepEqual(utcRange('previousMonth',new Date('2026-01-20Z')),{from:'2025-12-01',to:'2025-12-31'}))
test('previous month respects leap year',()=>assert.deepEqual(utcRange('previousMonth',new Date('2024-03-31Z')),{from:'2024-02-01',to:'2024-02-29'}))
test('year starts January first',()=>assert.deepEqual(utcRange('year',new Date('2026-08-31Z')),{from:'2026-01-01',to:'2026-08-31'}))
