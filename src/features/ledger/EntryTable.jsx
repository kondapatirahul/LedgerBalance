import { displayAmount } from './money.js'
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight } from 'lucide-react'
export default function EntryTable({ entries, accounts }) {
  if (!entries.length) return <p className="text-slate-400">No matching entries.</p>
  const names = new Map(accounts.map(account => [account.id, account.name]))
  return <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{['Date', 'Account', 'Type', 'Note', 'Amount'].map(label => <th key={label} scope="col" className="p-3 text-slate-400">{label}</th>)}</tr></thead><tbody>
    {entries.map(entry => <tr key={entry.id} className="border-t border-slate-800 transition-colors duration-150 hover:bg-slate-800/50"><td className="p-3 whitespace-nowrap">{new Date(entry.at).toLocaleString('en-IN')}</td><td className="p-3">{names.get(entry.accountId) ?? 'Unknown'}</td><td className="p-3"><span className="inline-flex items-center gap-2">{entry.kind === 'deposit' ? <ArrowDownLeft size={16} className="text-emerald-300" aria-hidden="true" /> : entry.kind === 'withdrawal' ? <ArrowUpRight size={16} className="text-rose-300" aria-hidden="true" /> : <ArrowLeftRight size={16} className="text-sky-300" aria-hidden="true" />}{entry.kind}</span></td><td className="p-3 break-words">{entry.note || 'â€”'}</td><td className={`p-3 whitespace-nowrap ${entry.delta > 0 ? 'text-emerald-300' : 'text-rose-300'}`}>{displayAmount(entry.delta)}</td></tr>)}
  </tbody></table></div>
}
