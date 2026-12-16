import { addAmount } from './money.js'
const string = value => typeof value === 'string' && value.length > 0
function unique(records) { return new Set(records.map(r=>r.id)).size===records.length }
export function validateLedger(state) {
  if (state?.version!==1 || !['accounts','entries','events'].every(k=>Array.isArray(state[k]))) throw new Error('Invalid backup structure.')
  const {accounts,entries,events}=state
  if (![accounts,entries,events].every(list=>list.every(r=>r && string(r.id)) && unique(list))) throw new Error('Invalid or duplicate record identifiers.')
  const ids=new Set(accounts.map(a=>a.id))
  if (!accounts.every(a=>string(a.name)&&a.name.length<=80&&['cash','bank','savings'].includes(a.type)&&string(a.createdAt)&&Number.isFinite(Date.parse(a.createdAt))&&(a.archived===undefined||typeof a.archived==='boolean'))) throw new Error('Invalid account record.')
  if (new Set(accounts.map(a=>a.name.toLowerCase())).size!==accounts.length) throw new Error('Duplicate account names.')
  if (!events.every(e=>string(e.action)&&string(e.at)&&Number.isFinite(Date.parse(e.at))&&typeof e.detail==='string')) throw new Error('Invalid audit record.')
  const eventIds=new Set(events.map(e=>e.id)), groups=new Map(), balances=new Map()
  for (const e of entries) {
    if (!ids.has(e.accountId)||!eventIds.has(e.movementId)||!['deposit','withdrawal','transfer'].includes(e.kind)||!Number.isSafeInteger(e.delta)||e.delta===0||!string(e.at)||!Number.isFinite(Date.parse(e.at))||typeof e.note!=='string') throw new Error('Invalid entry record.')
    const group=groups.get(e.movementId)??[];group.push(e);groups.set(e.movementId,group)
    const balance=addAmount(balances.get(e.accountId)??0,e.delta);if(balance<0) throw new Error('Negative historical balance.');balances.set(e.accountId,balance)
  }
  const eventMap=new Map(events.map(e=>[e.id,e]))
  for (const group of groups.values()) {
    const [a,b]=group
    const event=eventMap.get(a.movementId)
    if(event.action!==`movement.${a.kind}` || Date.parse(event.at)!==Date.parse(a.at) || group.some(e=>Date.parse(e.at)!==Date.parse(a.at)||e.note!==a.note)) throw new Error('Inconsistent movement metadata.')
    if (a.kind==='transfer') {if(group.length!==2||b.kind!=='transfer'||a.accountId===b.accountId||addAmount(a.delta,b.delta)!==0) throw new Error('Unbalanced transfer.')}
    else if(group.length!==1||(a.kind==='deposit'?a.delta<=0:a.delta>=0)) throw new Error('Invalid movement direction.')
  }
  if(accounts.some(a=>a.archived&&(balances.get(a.id)??0)!==0)) throw new Error('Archived account has a balance.')
  return state
}
