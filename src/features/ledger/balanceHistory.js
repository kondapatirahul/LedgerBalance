export function balanceHistory(statement) {
  let low=statement.opening, high=statement.opening
  for(const row of statement.rows){low=Math.min(low,row.balance);high=Math.max(high,row.balance)}
  return {low,high,change:statement.closing>statement.opening?'increased':statement.closing<statement.opening?'decreased':'unchanged'}
}
