export default function AccountFilters({filters,update,counts}) {
  const activeFilterCount = [
    filters.search.trim() !== '',
    filters.type !== '',
    filters.status !== 'all'
  ].filter(Boolean).length

  return <div className="ledger-form mb-4">
    <label>Find account<input value={filters.search} onChange={e=>update('search',e.target.value)}/></label>
    <label>Account type<select value={filters.type} onChange={e=>update('type',e.target.value)}><option value="">All types</option>{['bank','cash','savings'].map(t=><option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)} ({counts[t] ?? 0})</option>)}</select></label>
    <label>Status<select value={filters.status} onChange={e=>update('status',e.target.value)}><option value="all">All accounts</option><option value="active">Active</option><option value="archived">Archived</option></select></label>
    {activeFilterCount > 0 && <button type="button" onClick={() => { update('search', ''); update('type', ''); update('status', 'all') }} className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:text-white">Clear filters ({activeFilterCount})</button>}
  </div>
}
