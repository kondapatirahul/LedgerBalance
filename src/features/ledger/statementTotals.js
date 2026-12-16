import { addAmount } from './money.js'
export function statementTotals(statement) {
  let credits=0, debits=0
  for (const row of statement.rows) {
    if (row.delta > 0) credits=addAmount(credits,row.delta)
    else debits=addAmount(debits,-row.delta)
  }
  const net=addAmount(credits,-debits)
  return { credits, debits, net, count:statement.rows.length, reconciled:addAmount(statement.opening,net)===statement.closing }
}
