import * as React from 'react'
import { useMeta } from '@/lib/useMeta'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Input } from '@/components/ui/input'
import { ChartTooltip } from '@/components/ui/chart-tooltip'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { SectionTitle } from '@/components/ui/section-title'
import { Field } from '@/components/ui/field'
import { ResultRows } from '@/components/ui/result-rows'
import { LineSwatch } from '@/components/ui/line-swatch'
import { PageDialog } from '@/components/PageDialog'
import { fmtEur, fmtEurRound, niceTicks, tickY } from '@/lib/formatters'
import { parseEur, parseRate } from '@/lib/parse'
import { useWide } from '@/lib/useWide'
import { INK, AZZURRO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'

// ── Calculation ───────────────────────────────────────────────────────────────

/**
 * Annual payment (P) needed to reach a future value (FV) given:
 *   - r: annual interest rate as decimal
 *   - n: number of years
 * Formula: P = (FV * r) / ((1 + r)^n - 1)
 * Edge case r = 0: P = FV / n
 */
function calcolaVersamento(fv: number, r: number, n: number): number {
  if (n <= 0) return NaN
  if (fv <= 0) return NaN
  if (r === 0) return fv / n
  return (fv * r) / (Math.pow(1 + r, n) - 1)
}

// ── Chart ─────────────────────────────────────────────────────────────────────

const LINEE = [
  { key: 'Capitale accumulato', color: AZZURRO, dashed: false },
  { key: 'Versato totale', color: INK, dashed: true },
] as const

interface ChartProps {
  versamento: number
  r: number
  n: number
  fv: number
}

const AccumuloChart = React.memo(function AccumuloChart({ versamento, r, n, fv }: ChartProps) {
  const wide = useWide()
  const data = React.useMemo(() => {
    const points: { anno: number; 'Capitale accumulato': number; 'Versato totale': number }[] = [
      { anno: 0, 'Capitale accumulato': 0, 'Versato totale': 0 },
    ]
    let balance = 0
    for (let y = 1; y <= n; y++) {
      balance = (balance + versamento) * (1 + r)
      points.push({
        anno: y,
        'Capitale accumulato': Math.round(balance),
        'Versato totale': Math.round(versamento * y),
      })
    }
    return points
  }, [versamento, r, n])

  // Headroom above the goal so the threshold never sits on the top gridline.
  const y = niceTicks(fv * 1.15)
  // One tick every 5 years (10 on narrow screens) once the horizon is long enough.
  const step = wide ? 5 : 10
  const interval = n > step ? step - 1 : 0

  return (
    <div role="img" aria-label="Grafico: accumulo del capitale nel tempo fino all'obiettivo">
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
          <ReferenceLine
            y={fv}
            stroke={INK}
            strokeWidth={2}
            strokeDasharray="4 2"
            label={{ value: `Obiettivo ${fmtEurRound.format(fv)}`, position: 'insideBottomLeft', fontSize: 12, fill: INK }}
          />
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
  )
})

// ── Page ──────────────────────────────────────────────────────────────────────

const SEZIONI: DialogMenuItem[] = [
  { href: '#obiettivo', question: 'Quanto voglio avere?', hint: 'Il tuo obiettivo' },
  { href: '#risultato', question: 'Quanto esce di tasca mia?', hint: 'Il risultato' },
  { href: '#proiezione', question: 'Come cresce il capitale?', hint: "Proiezione dell'accumulo" },
]

export default function CalcoloObiettivo() {
  useMeta(
    'Calcola quanto versare per raggiungere il tuo obiettivo pensionistico',
    'Inserisci il capitale che vuoi raggiungere alla pensione: la calcolatrice ti dice esattamente quanto versare ogni anno e ogni mese nel fondo pensione complementare.',
  )
  const [capitaleInput,  setCapitaleInput]  = React.useState('150.000')
  const [tassoInput,     setTassoInput]     = React.useState('3')
  const [anniInput,      setAnniInput]      = React.useState('30')

  const fv   = parseEur(capitaleInput) || 0
  const r    = parseRate(tassoInput)
  const n    = Math.min(Math.max(1, parseInt(anniInput) || 1), 50)

  const versamento  = calcolaVersamento(fv, r, n)
  const versateTot  = isNaN(versamento) ? 0 : Math.round(versamento * n)
  const interessi   = isNaN(versamento) ? 0 : Math.round(fv - versateTot)
  const valid       = !isNaN(versamento) && isFinite(versamento) && versamento > 0

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Quanto devo versare?"
        lead="Quanto devo mettere da parte ogni anno per smettere di lavorare?"
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi vedere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <p className="mt-5 text-lg leading-snug">
          <strong>Non avrò mai una pensione.</strong>{' '}
          In questa pagina cerchiamo di capire, numeri alla mano, quali sono le tue esigenze.
          In base al risultato finale che vuoi ottenere, la pagina ti guiderà step by step
          per capire cosa devi fare per raggiungere il tuo obiettivo.
        </p>
      </PageDialog>

      {/* Il tuo obiettivo */}
      <section aria-labelledby="obiettivo" className="mt-16">
        <SectionTitle id="obiettivo">Il tuo obiettivo</SectionTitle>
        <p id="capitale-hint" className="mt-3 text-muted-foreground max-w-[65ch]">
          Usa il formato italiano per il capitale: punto come separatore migliaia (es. 500.000).
        </p>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 items-end gap-x-4 gap-y-5 max-w-3xl">
          <Field id="capitale" label="Capitale obiettivo (€)" className="col-span-2 sm:col-span-1">
            <Input
              id="capitale"
              value={capitaleInput}
              onChange={e => setCapitaleInput(e.target.value)}
              inputMode="decimal"
              placeholder="500.000"
              aria-describedby="capitale-hint"
            />
          </Field>
          <Field id="tasso" label="Rendimento annuo atteso (%)">
            <Input
              id="tasso"
              value={tassoInput}
              onChange={e => setTassoInput(e.target.value)}
              inputMode="decimal"
              placeholder="5"
            />
          </Field>
          <Field id="anni" label="Anni disponibili">
            <Input
              id="anni"
              type="number"
              min={1}
              max={50}
              value={anniInput}
              onChange={e => setAnniInput(e.target.value)}
            />
          </Field>
        </div>
      </section>

      {valid && (
        <>
          {/* Risultato */}
          <section aria-labelledby="risultato" className="mt-16">
            <SectionTitle id="risultato">Risultato</SectionTitle>

            <div className="px-panel mt-5 px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
              <div>
                <h3 className="text-lg font-bold">Versamento mensile necessario</h3>
                <p className="mt-1 text-display leading-tight font-bold" aria-live="polite">
                  {fmtEur.format(versamento / 12)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">versamento annuale ÷ 12</p>
              </div>
              <ResultRows
                rows={[
                  {
                    label: <><span className="block text-foreground font-bold">Versamento annuale necessario</span>da investire ogni anno per {n} anni</>,
                    value: <strong className="text-base">{fmtEur.format(versamento)}</strong>,
                  },
                  {
                    label: <><span className="block text-foreground font-bold">Totale versato di tasca tua</span>{n} × {fmtEur.format(versamento)}</>,
                    value: <strong className="text-base">{fmtEurRound.format(versateTot)}</strong>,
                  },
                  {
                    label: <><span className="block text-foreground font-bold">Interessi generati</span>obiettivo {fmtEurRound.format(fv)} − versato</>,
                    value: <strong className="text-base">{fmtEurRound.format(interessi)}</strong>,
                  },
                ]}
              />
            </div>

            <p className="mt-4 text-sm text-muted-foreground max-w-[65ch]">
              Questo calcolo assume un rendimento costante e versamenti annuali a fine periodo.
            </p>
          </section>

          {/* Proiezione */}
          <section aria-labelledby="proiezione" className="mt-16">
            <SectionTitle id="proiezione">Proiezione dell'accumulo</SectionTitle>
            <div className="px-panel mt-5 px-2 py-4 sm:px-4">
              <ul className="px-2 pb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                {LINEE.map(l => (
                  <li key={l.key} className="flex items-center gap-2">
                    <LineSwatch color={l.color} dashed={l.dashed} />
                    {l.key}
                  </li>
                ))}
              </ul>
              <AccumuloChart versamento={versamento} r={r} n={n} fv={fv} />
            </div>
          </section>
        </>
      )}

    </div>
  )
}
