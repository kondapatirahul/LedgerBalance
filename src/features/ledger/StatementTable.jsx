import { displayAmount } from './money.js'
export default function StatementTable({ statement }) {
  return <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-2"><p>Opening balance <strong className="block text-lg">{displayAmount(statement.opening)}</strong></p><p>Closing balance <strong className="block text-lg">{displayAmount(statement.closing)}</strong></p></div>
    {!statement.rows.length ? <p>No entries in this period.</p> : <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{['Date (UTC)', 'Type', 'Amount', 'Running balance'].map(label => <th key={label} scope="col" className="p-3">{label}</th>)}</tr></thead><tbody>{statement.rows.map(row => <tr key={row.id} className="border-t border-slate-800"><td className="p-3">{row.at.slice(0,10)}</td><td className="p-3">{row.kind}</td><td className="p-3">{displayAmount(row.delta)}</td><td className="p-3">{displayAmount(row.balance)}</td></tr>)}</tbody></table></div>}
  </div>
}
