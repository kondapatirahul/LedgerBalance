import {balanceIndex} from './balanceIndex.js'
export function backupSummary(state) {
  const balances=balanceIndex(state.entries)
  return {accounts:state.accounts.length,active:state.accounts.filter(a=>!a.archived).length,entries:state.entries.length,events:state.events.length,funded:state.accounts.filter(a=>(balances.get(a.id)??0)!==0).length}
}
