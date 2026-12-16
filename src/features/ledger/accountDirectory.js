export function accountDirectory(accounts, {search='',type='',status='all'}={}) {
  const query=search.trim().toLowerCase()
  return accounts.filter(a=>(!query||a.name.toLowerCase().includes(query))&&(!type||a.type===type)&& (status==='all'||(status==='archived'?!!a.archived:!a.archived)))
}
