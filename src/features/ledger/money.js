export function parseAmount(value) {
  const text = String(value).trim()
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(text)) throw new Error('Enter a valid amount with up to two decimal places.')
  const [whole, fraction = ''] = text.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}
export function displayAmount(paise) {
  if (!Number.isSafeInteger(paise)) throw new Error('Invalid ledger amount.')
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100)
}
export function addAmount(a, b) {
  const result = a + b
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || !Number.isSafeInteger(result)) throw new Error('Balance exceeds supported range.')
  return result
}
