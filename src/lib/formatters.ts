/** Currency formatter with 2 decimal places — e.g. "€ 1.234,56" */
export const fmtEur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', useGrouping: 'always' })

/** Currency formatter rounded to whole euros — e.g. "€ 1.235" */
export const fmtEurRound = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' })

const _fmtTick    = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0 })
const _fmtTickDec = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** Chart axis tick formatter: 1,5M € / 250k € / 740 € */
export function tickY(v: number): string {
  if (v >= 1_000_000) return `${_fmtTickDec.format(v / 1_000_000)}M €`
  if (v >= 1_000)     return `${_fmtTick.format(v / 1_000)}k €`
  return `${_fmtTick.format(v)} €`
}

/** Percentage with one decimal, Italian format — e.g. 0.081 → "8,1%" */
export function fmtPct1(r: number): string {
  return `${(r * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
}

/**
 * Even axis ticks from 0: a step of 1/2/2,5/5 × 10ⁿ giving at most `count` intervals,
 * with the top rounded up to a whole step. Returns the domain top and the tick list.
 */
export function niceTicks(max: number, count = 5): { top: number; ticks: number[] } {
  if (!(max > 0)) return { top: 1, ticks: [0, 1] }
  const raw = max / count
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw) ?? 10 * mag
  const top = Math.ceil(max / step) * step
  return { top, ticks: Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step) }
}

/** Number with fixed decimals, Italian format (−, comma) — e.g. fmtDec(3.391, 2) → "3,39" */
export function fmtDec(n: number, digits: number): string {
  const out = n.toLocaleString('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false })
  return out.replace('-', '−')
}
