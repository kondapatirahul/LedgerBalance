export default function AccountFilters({filters,update}) {
  return <div className="ledger-form mb-4">
    <label>Find account<input value={filters.search} onChange={e=>update('search',e.target.value)}/></label>
    <label>Account type<select value={filters.type} onChange={e=>update('type',e.target.value)}><option value="">All types</option>{['bank','cash','savings'].map(t=><option key={t}>{t}</option>)}</select></label>
    <label>Status<select value={filters.status} onChange={e=>update('status',e.target.value)}><option value="all">All accounts</option><option value="active">Active</option><option value="archived">Archived</option></select></label>
  </div>
}
