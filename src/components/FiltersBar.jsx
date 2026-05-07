export default function FiltersBar({
  dateFrom,
  dateTo,
  userId,
  users,
  onDateFromChange,
  onDateToChange,
  onUserChange,
}) {
  return (
    <div className="card filtersCard" role="search" aria-label="Filtros del dashboard">
      <div className="field">
        <label htmlFor="from">Desde</label>
        <input
          id="from"
          className="input"
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="to">Hasta</label>
        <input
          id="to"
          className="input"
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="seller">Vendedor</label>
        <select
          id="seller"
          className="select"
          value={userId}
          onChange={(e) => onUserChange(e.target.value)}
        >
          <option value="">Todos</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
