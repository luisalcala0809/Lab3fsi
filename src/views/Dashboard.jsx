import { useMemo, useState } from 'react'
import ChatPanel from '../components/ChatPanel'
import FiltersBar from '../components/FiltersBar'
import KpiCards from '../components/KpiCards'
import RevenueByStageChart from '../components/RevenueByStageChart'
import SalesTrendChart from '../components/SalesTrendChart'
import TopDealsTable from '../components/TopDealsTable'
import { users, stages, customers, deals } from '../data/mockData'
import {
  buildMonthlyWonRevenue,
  buildRevenueByStage,
  calcularDealsActivos,
  calcularPromedioDeals,
  calcularTotalRevenue,
  calcularWinRate,
  getDealDateForFiltering,
  isWithinDateRange,
} from '../utils/kpi'

function addDaysIso(iso, days) {
  const d = new Date(iso)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

const today = new Date().toISOString().slice(0, 10)
const defaultFrom = addDaysIso(today, -120)

export default function Dashboard() {
  const [dateFrom, setDateFrom] = useState(defaultFrom)
  const [dateTo, setDateTo] = useState(today)
  const [filterUserId, setFilterUserId] = useState('')

  const customersById = useMemo(
    () => Object.fromEntries(customers.map((c) => [c.id, c])),
    [],
  )
  const usersById = useMemo(() => Object.fromEntries(users.map((u) => [u.id, u])), [])

  const filteredDeals = useMemo(() => {
    return deals.filter((d) => {
      if (filterUserId && d.owner_id !== filterUserId) return false
      const ref = getDealDateForFiltering(d)
      return isWithinDateRange(ref, dateFrom, dateTo)
    })
  }, [dateFrom, dateTo, filterUserId])

  const totalRevenue = useMemo(() => calcularTotalRevenue(filteredDeals), [filteredDeals])
  const activeDeals = useMemo(() => calcularDealsActivos(filteredDeals), [filteredDeals])
  const winRate = useMemo(() => calcularWinRate(filteredDeals), [filteredDeals])
  const avgDealSize = useMemo(() => calcularPromedioDeals(filteredDeals), [filteredDeals])

  const revenueByStage = useMemo(
    () => buildRevenueByStage(filteredDeals, stages),
    [filteredDeals],
  )
  const monthlyWon = useMemo(() => buildMonthlyWonRevenue(filteredDeals), [filteredDeals])

  const topDeals = useMemo(() => {
    return [...filteredDeals]
      .sort((a, b) => (a.lastActivityAt < b.lastActivityAt ? 1 : -1))
      .slice(0, 8)
  }, [filteredDeals])

  const currency = filteredDeals[0]?.currency ?? 'USD'

  return (
    <div className="appShell">
      <header className="topRow">
        <div className="titleBlock">
          <h1>CRM — Responsable de ventas</h1>
          <p>KPIs y pipeline calculados en vivo desde datos simulados (sin backend).</p>
        </div>
        <FiltersBar
          dateFrom={dateFrom}
          dateTo={dateTo}
          userId={filterUserId}
          users={users}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          onUserChange={setFilterUserId}
        />
      </header>

      <KpiCards
        totalRevenue={totalRevenue}
        activeDeals={activeDeals}
        winRate={winRate}
        avgDealSize={avgDealSize}
        currency={currency}
      />

      <div className="mainGrid">
        <div className="stack">
          <RevenueByStageChart data={revenueByStage} currency={currency} />
          <SalesTrendChart data={monthlyWon} currency={currency} />
          <TopDealsTable
            rows={topDeals}
            customersById={customersById}
            usersById={usersById}
            currency={currency}
          />
        </div>
        <ChatPanel />
      </div>
    </div>
  )
}
