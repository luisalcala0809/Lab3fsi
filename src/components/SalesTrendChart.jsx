import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatMoney } from '../utils/kpi'

const blue = '#2563eb'
const grid = 'rgba(17, 24, 39, 0.06)'

function formatMonthLabel(ym) {
  const [y, m] = ym.split('-')
  const d = new Date(Number(y), Number(m) - 1, 1)
  return d.toLocaleDateString('es', { month: 'short', year: '2-digit' })
}

export default function SalesTrendChart({ data, currency }) {
  const chartData = data.map((row) => ({
    ...row,
    labelShort: formatMonthLabel(row.month),
  }))

  return (
    <div className="card">
      <div className="cardHeader">
        <h2>Evolución de ventas</h2>
        <span>Ingresos ganados por mes</span>
      </div>
      <div className="cardBody" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={grid} />
            <XAxis
              dataKey="labelShort"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 14,
                border: '1px solid rgba(17, 24, 39, 0.08)',
                boxShadow: '0 10px 30px rgba(16, 24, 40, 0.08)',
              }}
              formatter={(value, name) => {
                if (name === 'revenue') return [formatMoney(value, currency), 'Mes']
                return [value, name]
              }}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.month ? formatMonthLabel(payload[0].payload.month) : ''
              }
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke={blue}
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 2, fill: '#fff', stroke: blue }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
