import { addAmount } from './money.js'
import { accountBalance } from './accounts.js'
export function summarizeLedger(state) {
  let balance = 0, deposits = 0, withdrawals = 0
  for (const account of state.accounts) balance = addAmount(balance, accountBalance(state, account.id))
  for (const entry of state.entries) {
    if (entry.kind === 'deposit') deposits = addAmount(deposits, entry.delta)
    if (entry.kind === 'withdrawal') withdrawals = addAmount(withdrawals, -entry.delta)
  }
  return { balance, deposits, withdrawals, accounts: state.accounts.length }
}
