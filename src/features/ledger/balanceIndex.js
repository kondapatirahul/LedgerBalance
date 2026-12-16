import { addAmount } from './money.js'
export function balanceIndex(entries) {
  const balances=new Map()
  for(const entry of entries) balances.set(entry.accountId,addAmount(balances.get(entry.accountId)??0,entry.delta))
  return balances
}
