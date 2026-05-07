import { formatMoney } from '../utils/kpi'

function StatusPill({ status }) {
  const cls = `pill ${status}`
  const label = status === 'open' ? 'Abierto' : status === 'won' ? 'Ganado' : 'Perdido'
  return <span className={cls}>{label}</span>
}

export default function TopDealsTable({ rows, customersById, usersById, currency }) {
  return (
    <div className="card">
      <div className="cardHeader">
        <h2>Top deals recientes</h2>
        <span>Por última actividad</span>
      </div>
      <div className="cardBody" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Deal</th>
              <th>Cliente</th>
              <th>Vendedor</th>
              <th>Monto</th>
              <th>Estado</th>
              <th>Actualizado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.id}>
                <td>{d.title}</td>
                <td>{customersById[d.customer_id]?.name ?? '—'}</td>
                <td>{usersById[d.owner_id]?.name ?? '—'}</td>
                <td>{formatMoney(d.amount, currency)}</td>
                <td>
                  <StatusPill status={d.status} />
                </td>
                <td>{d.lastActivityAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
