import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatMoney } from '../utils/kpi'

const coral = '#ff6b4a'
const grid = 'rgba(17, 24, 39, 0.06)'

export default function RevenueByStageChart({ data, currency }) {
  return (
    <div className="card">
      <div className="cardHeader">
        <h2>Revenue por etapa</h2>
        <span>Ingresos ganados (atribución)</span>
      </div>
      <div className="cardBody" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={grid} vertical={false} />
            <XAxis
              dataKey="name"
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
              cursor={{ fill: 'rgba(37, 99, 235, 0.06)' }}
              contentStyle={{
                borderRadius: 14,
                border: '1px solid rgba(17, 24, 39, 0.08)',
                boxShadow: '0 10px 30px rgba(16, 24, 40, 0.08)',
              }}
              formatter={(value) => [formatMoney(value, currency), 'Revenue']}
            />
            <Bar dataKey="revenue" fill={coral} radius={[10, 10, 10, 10]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
