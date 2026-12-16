export function movementReceipt(entries, accounts, id) {
  const legs = entries.filter(entry => entry.movementId === id)
  if (!legs.length) throw new Error('Movement not found.')
  const names = new Map(accounts.map(a => [a.id, a.name]))
  return { id, at: legs[0].at, kind: legs[0].kind, note: legs[0].note,
    legs: legs.map(e => ({ account: names.get(e.accountId) ?? e.accountId, delta: e.delta })) }
}
