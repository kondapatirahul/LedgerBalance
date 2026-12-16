import { balanceIndex } from './balanceIndex.js'
import { addAmount } from './money.js'
export function accountBreakdown(state) {
  const balances=balanceIndex(state.entries)
  const groups=new Map()
  for(const account of state.accounts){
    const row=groups.get(account.type)??{type:account.type,active:0,archived:0,balance:0}
    row[account.archived?'archived':'active']++
    row.balance=addAmount(row.balance,balances.get(account.id)??0)
    groups.set(account.type,row)
  }
  return [...groups.values()].sort((a,b)=>a.type.localeCompare(b.type))
}
