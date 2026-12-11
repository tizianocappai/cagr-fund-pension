import * as React from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/field'
import { ChartTooltip } from '@/components/ui/chart-tooltip'
import { LineSwatch } from '@/components/ui/line-swatch'
import { fmtEurRound, niceTicks, tickY } from '@/lib/formatters'
import { parseEur, parseSignedRate } from '@/lib/parse'
import { useWide } from '@/lib/useWide'
import { cn } from '@/lib/utils'
import { INK, AZZURRO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'

const LINEE = [
  { key: 'Capitale totale', color: AZZURRO, dashed: false },
  { key: 'Versato cumulato', color: INK, dashed: true },
] as const

export type Flow = 'cometa' | 'fonte'

interface Props {
  flow: Flow
  defaultAderente: number
  defaultAzienda: number
  defaultTfr: number
  defaultRate?: number
}

/**
 * Compound interest accumulation starting from 0.
 * Each year: balance = (balance + annualContrib) * (1 + rate).
 * Returns an array of length (years + 1) where index 0 = 0.
 */
function compound(annualContrib: number, rate: number, years: number): number[] {
  const out: number[] = [0]
  let v = 0
  for (let y = 1; y <= years; y++) {
    v = (v + annualContrib) * (1 + rate)
    out.push(Math.round(v))
  }
  return out
}

export const ForecastChart = React.memo(function ForecastChart({
  flow: _flow,
  defaultAderente,
  defaultAzienda,
  defaultTfr,
  defaultRate,
}: Props) {
  const [rate,     setRate]     = React.useState(() =>
    defaultRate != null ? (defaultRate * 100).toFixed(2).replace('.', ',') : '3'
  )
  const [aderente, setAderente] = React.useState(() => String(Math.round(defaultAderente)))
  const [azienda,  setAzienda]  = React.useState(() => String(Math.round(defaultAzienda)))
  const [tfr,      setTfr]      = React.useState(() => String(Math.round(defaultTfr)))
  const [years,    setYears]    = React.useState('20')
  const wide = useWide()

  const r           = parseSignedRate(rate)
  const cAderente   = parseEur(aderente)
  const cAzienda    = parseEur(azienda)
  const cTfr        = parseEur(tfr)
  const forecastYrs = Math.min(Math.max(1, parseInt(years) || 20), 50)

  const totalAnnual = cAderente + cAzienda + cTfr

  const data = React.useMemo(() => {
    const sTotal = compound(totalAnnual, r, forecastYrs)
    const points: { anno: number; 'Capitale totale': number; 'Versato cumulato': number }[] = []
    for (let y = 0; y <= forecastYrs; y++) {
      points.push({
        anno: y,
        'Capitale totale': sTotal[y],
        'Versato cumulato': Math.round(totalAnnual * y),
      })
    }
    return points
  }, [r, totalAnnual, forecastYrs])

  const last = data[forecastYrs]
  const y = niceTicks(Math.max(last['Capitale totale'], last['Versato cumulato']))
  const step = wide ? 5 : 10
  const interval = forecastYrs > step ? step - 1 : 0

  return (
    <>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 items-end gap-x-4 gap-y-5 max-w-3xl print:hidden">
        <Field id="fc-rate" label="Rendimento medio annuo (%)">
          <Input id="fc-rate" value={rate} onChange={e => setRate(e.target.value)} inputMode="decimal" placeholder="3" />
        </Field>
        <Field id="fc-years" label="Anni di proiezione">
          <Input id="fc-years" type="number" min={1} max={50} value={years} onChange={e => setYears(e.target.value)} />
        </Field>
        <div className="hidden sm:block" aria-hidden="true" />
        <Field id="fc-aderente" label="Contributo aderente / anno (€)">
          <Input id="fc-aderente" value={aderente} onChange={e => setAderente(e.target.value)} inputMode="decimal" placeholder="0" />
        </Field>
        <Field id="fc-azienda" label="Contributo azienda / anno (€)">
          <Input id="fc-azienda" value={azienda} onChange={e => setAzienda(e.target.value)} inputMode="decimal" placeholder="0" />
        </Field>
        <Field id="fc-tfr" label="TFR / anno (€)">
          <Input id="fc-tfr" value={tfr} onChange={e => setTfr(e.target.value)} inputMode="decimal" placeholder="0" />
        </Field>
      </div>

      <p className="mt-5 text-muted-foreground max-w-[65ch]">
        La linea <strong className="text-foreground">Capitale totale</strong> è l'interesse composto
        applicato alla somma di tutti i contributi annui, al tasso di rendimento impostato, ed equivale
        al patrimonio accumulato dai versamenti futuri. La linea tratteggiata mostra quanto avrai
        versato, senza interessi.
      </p>

      <div className="px-panel mt-5 px-2 py-4 sm:px-4 print:hidden">
        <ul className="px-2 pb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {LINEE.map(l => (
            <li key={l.key} className="flex items-center gap-2">
              <LineSwatch color={l.color} dashed={l.dashed} />
              {l.key}
            </li>
          ))}
        </ul>
        <div role="img" aria-label="Grafico: proiezione futura del capitale">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top: 8, right: 20, bottom: 0, left: 0 }}>
              <CartesianGrid stroke={NEBBIA} vertical={false} />
              <XAxis
                dataKey="anno"
                tickFormatter={v => (v === 0 ? 'Oggi' : `+${v}`)}
                interval={interval}
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, y.top]}
                ticks={y.ticks}
                tickFormatter={tickY}
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                width={64}
              />
              <Tooltip content={<ChartTooltip colorProp="stroke" />} cursor={{ stroke: BORDO }} />
              {LINEE.map(l => (
                <Line
                  key={l.key}
                  type="monotone"
                  dataKey={l.key}
                  stroke={l.color}
                  strokeWidth={l.dashed ? 2 : 3}
                  strokeDasharray={l.dashed ? '4 2' : undefined}
                  dot={false}
                  activeDot={{ r: 4 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Year-by-year table; below 640px one line per year with three columns (versato annuo is constant, interessi = capitale − versato). */}
      <div className="px-panel mt-5 px-1 py-3 sm:px-4">
        <table className="w-full text-sm border-collapse tabular-nums">
          <thead>
            <tr>
              <th scope="col" className="px-2 sm:px-3 py-2 text-left font-bold">Anno</th>
              <th scope="col" className="px-3 py-2 text-right font-bold max-sm:hidden">Versato annuo</th>
              <th scope="col" className="px-2 sm:px-3 py-2 text-right font-bold">Versato cumulato</th>
              <th scope="col" className="px-3 py-2 text-right font-bold max-sm:hidden">Interessi maturati</th>
              <th scope="col" className="px-2 sm:px-3 py-2 text-right font-bold">Capitale totale</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(1).map(row => {
              const versatoCumulato   = totalAnnual * row.anno
              const interessiMaturati = row['Capitale totale'] - versatoCumulato
              return (
                <tr key={row.anno} className="border-t border-border">
                  <th scope="row" className="px-2 sm:px-3 py-2 sm:py-2.5 text-left font-bold">+{row.anno}</th>
                  <td className="px-3 py-2.5 text-right text-muted-foreground max-sm:hidden">{fmtEurRound.format(totalAnnual)}</td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5 text-right">{fmtEurRound.format(versatoCumulato)}</td>
                  <td className={cn('px-3 py-2.5 text-right max-sm:hidden', interessiMaturati < 0 && 'text-destructive')}>{fmtEurRound.format(interessiMaturati)}</td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5 text-right font-bold">{fmtEurRound.format(row['Capitale totale'])}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
})
