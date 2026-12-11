import * as React from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { fmtEurRound, niceTicks, tickY } from '@/lib/formatters'
import { type ContributionColumn } from '@/lib/providerConfig'
import { INK, ROSSO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'

interface YearRow {
  year: number
  aderente: number
  azienda: number
  tfr: number
  altro: number
  fees: number
}

interface Props {
  yearRows: YearRow[]
  columns: ContributionColumn[]
}

interface TipProps {
  active?: boolean
  label?: number
  payload?: { dataKey: string; value: number; fill: string }[]
}

/** Pixel-field tooltip: a square swatch carries each series' colour, text stays ink (bordo text would not read). */
function ContribTooltip({ active, label, payload }: TipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="px-field px-2 py-1 text-sm min-w-44">
      <p className="font-bold mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 shrink-0" style={{ backgroundColor: p.fill }} />
          <span className="flex-1">{p.dataKey}</span>
          <span className={p.value < 0 ? 'tabular-nums text-destructive' : 'tabular-nums'}>
            {p.value < 0 ? '−' : ''}{fmtEurRound.format(Math.abs(p.value))}
          </span>
        </p>
      ))}
    </div>
  )
}

/**
 * One bar per year: contributions stacked above zero, fees (a loss) below it in red.
 * The swatch row above the chart is the legend.
 */
export const ContributionsChart = React.memo(function ContributionsChart({ yearRows, columns }: Props) {
  const data = React.useMemo(
    () => yearRows.map(r => {
      const entry: Record<string, number> = { year: r.year }
      for (const col of columns) entry[col.label] = Math.round(r[col.key])
      entry['Spese'] = -Math.round(Math.abs(r.fees))
      return entry
    }),
    [yearRows, columns],
  )

  // Round steps from 0 up to the tallest stack; one step below zero only when there are fees to show.
  const y = React.useMemo(() => {
    const maxStack = Math.max(...yearRows.map(r => columns.reduce((sum, c) => sum + Math.max(0, r[c.key]), 0)), 1)
    const maxFee = Math.max(...yearRows.map(r => Math.abs(r.fees)), 0)
    const up = niceTicks(maxStack, 4)
    // The band below zero is sized to the fees (rounded up), not to a full positive step.
    const down = niceTicks(maxFee, 1).top
    return maxFee > 0
      ? { domain: [-down, up.top] as [number, number], ticks: [-down, ...up.ticks] }
      : { domain: [0, up.top] as [number, number], ticks: up.ticks }
  }, [yearRows, columns])

  const series = [...columns.map(c => ({ label: c.label, color: c.chartFill })), { label: 'Spese', color: ROSSO }]

  return (
    <div className="px-panel mt-5 px-2 py-4 sm:px-4">
      <ul className="px-2 pb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {series.map(s => (
          <li key={s.label} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3" style={{ backgroundColor: s.color }} />
            {s.label}
          </li>
        ))}
      </ul>
      <div role="img" aria-label="Grafico: contributi versati e spese per anno">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} stackOffset="sign" margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke={NEBBIA} />
            <XAxis dataKey="year" tick={AXIS_TICK} axisLine={false} tickLine={false} />
            <YAxis domain={y.domain} ticks={y.ticks} tickFormatter={v => (v < 0 ? `−${tickY(-v)}` : tickY(v))} tick={AXIS_TICK} axisLine={false} tickLine={false} width={64} />
            <Tooltip content={<ContribTooltip />} cursor={{ fill: NEBBIA, fillOpacity: 0.5 }} />
            <ReferenceLine y={0} stroke={INK} strokeWidth={2} />
            {series.map(s => (
              <Bar key={s.label} dataKey={s.label} stackId="anno" fill={s.color} radius={0} maxBarSize={32} isAnimationActive={false} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
})
