import {parseAmount} from './money.js'
export function amountRange(min='',max='') {
  const lower=min===''?0:parseAmount(min)
  const upper=max===''?Number.MAX_SAFE_INTEGER:parseAmount(max)
  if(lower>upper) throw new Error('Minimum amount must not exceed maximum.')
  return {lower,upper}
}
