import { ArrowLeftRight, ArrowRight, FileText, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../../shared/components/Card.jsx'
import { dashboardLinks } from '../data/dashboardLinks.js'

const icons = {
  wallet: Wallet,
  arrows: ArrowLeftRight,
  file: FileText,
}

export default function DashboardQuickLinks() {
  return (
    <section aria-label="Dashboard quick links" className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-100">Quick links</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {dashboardLinks.map((item) => {
          const Icon = icons[item.icon]

          return (
            <Card key={item.to}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-medium text-slate-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
                {Icon && <Icon size={20} className="shrink-0 text-emerald-300" />}
              </div>
              <Link
                to={item.to}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-200"
              >
                {item.label}
                <ArrowRight size={15} />
              </Link>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
