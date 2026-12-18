import { parseCsv } from './parseCsv.js'
import { validateDay } from '../ledger/recordDates.js'

export const statementTemplate = 'date,amount,reference\r\n2026-01-01,150.25,DEMO-001\r\n2026-01-02,-25.00,DEMO-002\r\n'

export function parseSignedAmount(text) {
  const trimmed = text.trim()
  const negative = trimmed.startsWith('-')
  const digits = negative ? trimmed.slice(1) : trimmed
  if (!/^\d{1,14}(\.\d{1,2})?$/.test(digits)) throw new Error('Enter a valid amount with up to two decimal places.')
  const [whole, fraction = ''] = digits.split('.')
  const exact = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0') || '0')
  if (exact === 0n) throw new Error('Amount cannot be zero.')
  if (exact > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('Amount exceeds the supported range.')
  const magnitude = Number(exact)
  return negative ? -magnitude : magnitude
}

export function importStatement(text) {
  const [header, ...rows] = parseCsv(text)
  if (!header || header.length !== 3 ||
      header.map(value => value.trim().toLowerCase()).join(',') !== 'date,amount,reference') {
    throw new Error('Expected CSV columns: date,amount,reference.')
  }
  if (!rows.length) throw new Error('Import contains no statement records.')
  const refs = new Set()
  return rows.map((row, index) => {
    try {
      if (row.length !== 3) throw new Error('Expected exactly three fields.')
      const [date, amount, reference] = row.map(value => value.trim())
      if (!date) throw new Error('Date is required.')
      validateDay(date)
      if (!reference || reference.length > 120) throw new Error('Reference must contain 1–120 characters.')
      if (refs.has(reference)) throw new Error('Duplicate reference.')
      refs.add(reference)
      return { id: reference, date, delta: parseSignedAmount(amount) }
    } catch (error) {
      throw new Error(`Record ${index + 1}: ${error.message}`)
    }
  })
}
