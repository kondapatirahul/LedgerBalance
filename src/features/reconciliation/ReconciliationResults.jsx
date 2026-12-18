import { displayAmount } from '../ledger/money.js'
import { downloadCsv } from '../ledger/csv.js'
import { reconciliationCsv } from './reconciliationCsv.js'
import { utcDay } from '../ledger/recordDates.js'
import Card from '../../shared/components/Card.jsx'

function RecordList({ title, items, imported }) {
  return <Card title={title} description={`${items.length} records`}>
    {!items.length ? <p className="text-slate-400">No records.</p> : <div className="max-h-72 overflow-auto">
      <table className="w-full text-left text-sm">
        <thead><tr><th>Date</th><th>Reference</th><th>Amount</th></tr></thead>
        <tbody>{items.map(item => <tr key={item.id} className="border-t border-slate-700">
          <td className="py-2">{imported ? item.date : utcDay(item.at)}</td>
          <td className="break-all px-2">{item.id}</td>
          <td>{displayAmount(item.delta)}</td>
        </tr>)}</tbody>
      </table>
    </div>}
  </Card>
}

export default function ReconciliationResults({ result }) {
  return <div className="space-y-4" aria-live="polite">
    <Card title={result.complete ? 'All records matched' : 'Review differences'}
      description={`${result.from} to ${result.to} UTC · exact date and amount matches only`}
      action={<button className="ledger-action" onClick={() => downloadCsv(reconciliationCsv(result), 'sandbox-reconciliation.csv')}>Export report</button>}>
      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          ['Imported net', displayAmount(result.statementNet)],
          ['Ledger net', displayAmount(result.ledgerNet)],
          ['Difference', displayAmount(result.difference)],
          ['Matched', result.matched.length],
          ['Ambiguous groups', result.ambiguous.length],
          ['Unmatched records', result.missingLocal.length + result.missingStatement.length]
        ].map(([label,value]) => <div key={label}><dt className="text-slate-400">{label}</dt><dd className="text-lg font-semibold">{value}</dd></div>)}
      </dl>
      <p className="mt-4 text-sm text-slate-400">Matching is a sandbox comparison, not proof that a bank transaction occurred. Duplicate date and amount combinations require review.</p>
    </Card>
    <div className="grid gap-4 lg:grid-cols-2">
      <RecordList title="Missing from ledger" items={result.missingLocal} imported />
      <RecordList title="Missing from import" items={result.missingStatement} />
    </div>
    {result.ambiguous.map(group => <Card key={group.key} title="Ambiguous match" description={group.key}>
      <p>{group.statement.length} imported records · {group.ledger.length} ledger entries</p>
    </Card>)}
  </div>
}
