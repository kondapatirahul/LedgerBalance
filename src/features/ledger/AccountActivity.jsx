import {utcDay} from './recordDates.js'
export default function AccountActivity({activity}) {
  return <p className="text-sm text-slate-400">{activity ? `${activity.count} postings · Last activity ${utcDay(activity.last)} UTC` : 'No postings yet. Deposits, withdrawals, and transfers will appear here.'}</p>
}
