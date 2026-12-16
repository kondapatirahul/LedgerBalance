import {auditCounts} from './auditCounts.js'
export default function AuditCounts({events,onSelect}) {
  return <div className="flex flex-wrap gap-2 mb-4">{auditCounts(events).map(([action,count])=><button type="button" className="ledger-action" key={action} onClick={()=>onSelect(action)}>{action} ({count})</button>)}</div>
}
