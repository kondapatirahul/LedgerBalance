export default function EntrySort({value,onChange}) {
  return <label>Sort entries<select value={value} onChange={e=>onChange(e.target.value)}>
    <option value="recent">Newest first</option><option value="oldest">Oldest first</option>
    <option value="largest">Largest amount</option><option value="smallest">Smallest amount</option>
  </select></label>
}
