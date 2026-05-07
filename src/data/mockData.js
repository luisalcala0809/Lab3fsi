function createSeededRng(seed = 42) {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let x = Math.imul(t ^ (t >>> 15), 1 | t)
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

function addDays(isoDate, days) {
  const d = new Date(isoDate)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

function toISODate(d) {
  return new Date(d).toISOString().slice(0, 10)
}

const today = toISODate(new Date())
const rng = createSeededRng(20260506)

export const users = [
  { id: 'u-1', name: 'Luis Gómez', role: 'AE' },
  { id: 'u-2', name: 'Ana Pérez', role: 'AE' },
  { id: 'u-3', name: 'Carlos Ruiz', role: 'SDR' },
  { id: 'u-4', name: 'María López', role: 'AE' },
]

export const stages = [
  { id: 's-1', name: 'Prospecting', order: 1 },
  { id: 's-2', name: 'Qualified', order: 2 },
  { id: 's-3', name: 'Proposal', order: 3 },
  { id: 's-4', name: 'Negotiation', order: 4 },
  { id: 's-5', name: 'Closed', order: 5 },
]

export const customers = [
  { id: 'c-1', name: 'NovaRetail', industry: 'Retail', size: 'Mid-market' },
  { id: 'c-2', name: 'CloudZen', industry: 'SaaS', size: 'SMB' },
  { id: 'c-3', name: 'FinPeak', industry: 'Fintech', size: 'Enterprise' },
  { id: 'c-4', name: 'Medora', industry: 'Healthcare', size: 'Mid-market' },
  { id: 'c-5', name: 'Buildify', industry: 'Construction', size: 'SMB' },
  { id: 'c-6', name: 'LogiPro', industry: 'Logistics', size: 'Mid-market' },
  { id: 'c-7', name: 'EduSphere', industry: 'EdTech', size: 'SMB' },
  { id: 'c-8', name: 'HelioEnergy', industry: 'Energy', size: 'Enterprise' },
]

const dealNames = [
  'CRM rollout',
  'Sales analytics',
  'Pipeline cleanup',
  'RevOps dashboard',
  'Enablement suite',
  'Integrations pack',
  'Forecasting module',
  'Enterprise renewal',
  'Team expansion',
  'Multi-region license',
]

function pick(list) {
  return list[Math.floor(rng() * list.length)]
}

function moneyBetween(min, max) {
  const raw = min + (max - min) * rng()
  return Math.round(raw / 100) * 100
}

function weightedStatus() {
  const x = rng()
  if (x < 0.58) return 'open'
  if (x < 0.80) return 'won'
  return 'lost'
}

function stageForOpenDeal() {
  const x = rng()
  if (x < 0.40) return 's-1'
  if (x < 0.70) return 's-2'
  if (x < 0.88) return 's-3'
  return 's-4'
}

/** Etapa de atribución de ingreso (solo ganados); el pipeline usa stage_id. */
function pickWonFromStage() {
  const x = rng()
  if (x < 0.12) return 's-2'
  if (x < 0.32) return 's-3'
  if (x < 0.62) return 's-4'
  return 's-5'
}

function daysAgo(maxDays) {
  return -Math.floor(rng() * maxDays)
}

export const deals = Array.from({ length: 34 }).map((_, idx) => {
  const status = weightedStatus()
  const user = pick(users)
  const customer = pick(customers)

  let stage_id
  let wonFromStageId = null
  if (status === 'open') {
    stage_id = stageForOpenDeal()
  } else {
    stage_id = 's-5'
    if (status === 'won') wonFromStageId = pickWonFromStage()
  }

  const created_at = addDays(today, daysAgo(120))
  const expected_close_date = addDays(created_at, 14 + Math.floor(rng() * 45))

  let closed_at = null
  if (status === 'won' || status === 'lost') {
    const closeDelta = 10 + Math.floor(rng() * 70)
    closed_at = addDays(created_at, closeDelta)
  }

  const amount = (() => {
    if (customer.size === 'Enterprise') return moneyBetween(25000, 160000)
    if (customer.size === 'Mid-market') return moneyBetween(12000, 75000)
    return moneyBetween(4000, 28000)
  })()

  return {
    id: `d-${idx + 1}`,
    title: `${pick(dealNames)} — ${customer.name}`,
    amount,
    currency: 'USD',
    status, // "open" | "won" | "lost"
    owner_id: user.id,
    customer_id: customer.id,
    stage_id,
    wonFromStageId,
    created_at, // ISO date
    expected_close_date, // ISO date
    closed_at, // ISO date | null
    lastActivityAt: addDays(today, daysAgo(30)),
  }
})

export const crmData = {
  users,
  stages,
  customers,
  deals,
}

