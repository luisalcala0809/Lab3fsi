function safeNumber(n) {
  return Number.isFinite(n) ? n : 0
}

export function calcularTotalRevenue(deals) {
  return deals
    .filter((d) => d.status === 'won')
    .reduce((sum, d) => sum + safeNumber(d.amount), 0)
}

export function calcularDealsActivos(deals) {
  return deals.filter((d) => d.status === 'open').length
}

export function calcularWinRate(deals) {
  const won = deals.filter((d) => d.status === 'won').length
  const lost = deals.filter((d) => d.status === 'lost').length
  const denom = won + lost
  return denom === 0 ? 0 : won / denom
}

export function calcularPromedioDeals(deals) {
  const wonDeals = deals.filter((d) => d.status === 'won')
  if (!wonDeals.length) return 0
  const total = wonDeals.reduce((sum, d) => sum + safeNumber(d.amount), 0)
  return total / wonDeals.length
}

export function formatMoney(amount, currency = 'USD') {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${currency} ${Math.round(amount)}`
  }
}

export function formatPercent(value) {
  return `${Math.round(value * 100)}%`
}

export function getDealDateForFiltering(deal) {
  return deal.closed_at ?? deal.created_at
}

export function isWithinDateRange(isoDate, fromIso, toIso) {
  if (!isoDate) return false
  const x = new Date(isoDate).getTime()
  const fromOk = fromIso ? x >= new Date(fromIso).getTime() : true
  const toOk = toIso ? x <= new Date(toIso).getTime() : true
  return fromOk && toOk
}

/** Ingresos ganados agrupados por etapa de atribución (wonFromStageId). */
export function buildRevenueByStage(deals, stages) {
  const byId = Object.fromEntries(stages.map((s) => [s.id, 0]))
  for (const d of deals) {
    if (d.status !== 'won') continue
    const key = d.wonFromStageId || d.stage_id
    if (byId[key] != null) byId[key] += safeNumber(d.amount)
  }
  return [...stages]
    .sort((a, b) => a.order - b.order)
    .map((s) => ({
      name: s.name,
      revenue: byId[s.id] || 0,
    }))
}

/** Serie temporal: ingresos ganados por mes (closed_at). */
export function buildMonthlyWonRevenue(deals) {
  const map = new Map()
  for (const d of deals) {
    if (d.status !== 'won' || !d.closed_at) continue
    const month = d.closed_at.slice(0, 7)
    map.set(month, (map.get(month) || 0) + safeNumber(d.amount))
  }
  const keys = [...map.keys()].sort()
  let cumulative = 0
  return keys.map((month) => {
    const revenue = map.get(month) || 0
    cumulative += revenue
    return {
      month,
      label: month,
      revenue,
      cumulative,
    }
  })
}

