import { formatMoney, formatPercent } from '../utils/kpi'

export default function KpiCards({
  totalRevenue,
  activeDeals,
  winRate,
  avgDealSize,
  currency,
}) {
  return (
    <div className="kpiGrid">
      <div className="card kpiCard">
        <div className="kpiLabel">Total revenue</div>
        <div className="kpiValueRow">
          <div className="kpiValue">{formatMoney(totalRevenue, currency)}</div>
          <span className="kpiBadge coral">Won</span>
        </div>
      </div>
      <div className="card kpiCard">
        <div className="kpiLabel">Active deals</div>
        <div className="kpiValueRow">
          <div className="kpiValue">{activeDeals}</div>
          <span className="kpiBadge">Open</span>
        </div>
      </div>
      <div className="card kpiCard">
        <div className="kpiLabel">Win rate</div>
        <div className="kpiValueRow">
          <div className="kpiValue">{formatPercent(winRate)}</div>
          <span className="kpiBadge green">Won / (Won+Lost)</span>
        </div>
      </div>
      <div className="card kpiCard">
        <div className="kpiLabel">Avg deal size</div>
        <div className="kpiValueRow">
          <div className="kpiValue">{formatMoney(avgDealSize, currency)}</div>
          <span className="kpiBadge">Promedio</span>
        </div>
      </div>
    </div>
  )
}
