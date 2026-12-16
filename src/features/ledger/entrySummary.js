import {addAmount} from './money.js'
export function entrySummary(entries) {
  let credits=0,debits=0
  for(const e of entries) {
    if(e.delta>=0) credits=addAmount(credits,e.delta)
    else debits=addAmount(debits,-e.delta)
  }
  return {credits,debits,net:addAmount(credits,-debits)}
}
