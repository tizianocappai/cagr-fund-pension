import * as React from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartTooltip } from '@/components/ui/chart-tooltip'
import { ResultRows } from '@/components/ui/result-rows'
import { LineSwatch } from '@/components/ui/line-swatch'
import { fmtDec, fmtEur, fmtEurRound, niceTicks, tickY } from '@/lib/formatters'
import { useWide } from '@/lib/useWide'
import { INK, AZZURRO, ROSSO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'
import {
  calculateTER,
  calculateAverageCapital,
  calculateLostCapital,
  compareScenarios,
  estimateAnnualContribution,
  getCostBenchmark,
} from '@/lib/costAnalysis'
import type { Flow } from '@/components/ForecastChart'

const LINEE = [
  { key: 'Con TER ottimizzato', color: AZZURRO, dashed: false },
  { key: 'Con TER attuale', color: INK, dashed: true },
] as const

interface Results {
  xirr: number
  totalFees: number
  currentValue: number
  years: number
  yearRows: Array<{
    year: number
    aderente: number
    azienda: number
    tfr: number
    altro: number
    fees: number
  }>
}

interface Props {
  results: Results
  flow: Flow
}

export function CostAnalysis({ results, flow }: Props) {
  const wide = useWide()
  // Calculate metrics
  const avgCapital = calculateAverageCapital(results.yearRows)
  const ter = calculateTER(Math.abs(results.totalFees), avgCapital, results.years)
  const benchmark = getCostBenchmark(flow)
  const currentYear = new Date().getFullYear()
  const costImpact = calculateLostCapital(results.yearRows, results.xirr, currentYear)

  // Future projections (30 years)
  const avgAnnualContribution = estimateAnnualContribution(results.yearRows)
  const optimizedTER = Math.max(0.002, benchmark.ter - 0.001) // Benchmark - 0.10%
  const [currentScenario, optimizedScenario] = compareScenarios(
    results.currentValue,
    avgAnnualContribution,
    30,
    ter,
    optimizedTER,
    results.xirr
  )

  const potentialSavings = optimizedScenario.finalCapital - currentScenario.finalCapital

  // TER comparison status
  const terDiff = ter - benchmark.ter
  const terStatus =
    terDiff > 0.002 ? 'Sopra media' : terDiff < -0.001 ? 'Sotto media' : 'In linea'

  // Chart data: yearly fees
  const feesChartData = React.useMemo(() => results.yearRows.map(row => ({
    year: row.year,
    Spese: Math.round(Math.abs(row.fees)),
  })), [results.yearRows])

  // Chart data: future projection
  const projectionData = React.useMemo(() => {
    const points = []
    let capitalCurrent = results.currentValue
    let capitalOptimized = results.currentValue

    points.push({
      anno: 0,
      'Con TER attuale': Math.round(capitalCurrent),
      'Con TER ottimizzato': Math.round(capitalOptimized),
    })

    for (let year = 1; year <= 30; year++) {
      capitalCurrent += avgAnnualContribution
      capitalCurrent = capitalCurrent * (1 + results.xirr - ter)

      capitalOptimized += avgAnnualContribution
      capitalOptimized = capitalOptimized * (1 + results.xirr - optimizedTER)

      points.push({
        anno: year,
        'Con TER attuale': Math.round(capitalCurrent),
        'Con TER ottimizzato': Math.round(capitalOptimized),
      })
    }

    return points
  }, [results.currentValue, results.xirr, avgAnnualContribution, ter, optimizedTER])

  const lastPoint = projectionData[projectionData.length - 1]
  const projY = niceTicks(Math.max(lastPoint['Con TER attuale'], lastPoint['Con TER ottimizzato']))
  const feesY = niceTicks(Math.max(...feesChartData.map(d => d.Spese), 1), 4)

  const scenario = (title: string, sc: typeof currentScenario) => (
    <div>
      <h4 className="font-bold">{title}</h4>
      <div className="mt-1">
        <ResultRows
          rows={[
            { label: 'Spese future stimate', value: <span className="text-destructive">−{fmtEurRound.format(sc.totalFees)}</span> },
            { label: 'Capitale finale netto', value: <strong className="text-base">{fmtEurRound.format(sc.finalCapital)}</strong> },
          ]}
        />
      </div>
    </div>
  )

  return (
    <>
      <p className="mt-3 text-muted-foreground max-w-[65ch]">
        <strong className="text-foreground">Cosa sono i costi?</strong>{' '}
        Il <strong className="text-foreground">TER (Total Expense Ratio)</strong> misura il costo annuo del fondo come
        percentuale del patrimonio. Include commissioni di gestione, spese amministrative e altri
        oneri. Un TER più basso significa che una quota maggiore del tuo capitale lavora per te.
      </p>

      {/* TER Confronto */}
      <div className="mt-8 print:break-inside-avoid">
        <h3 className="text-xl font-bold">Confronto TER</h3>
        <div className="px-panel mt-4 px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
          <div>
            <h4 className="text-lg font-bold">Il tuo TER</h4>
            <p className="mt-1 text-display leading-tight font-bold">{fmtDec(ter * 100, 2)}%</p>
            <p className="mt-1 text-sm text-muted-foreground">Costo effettivo annuo</p>
          </div>
          <ResultRows
            rows={[
              {
                label: <><span className="block text-foreground font-bold">Media mercato</span>{benchmark.label} ({benchmark.range})</>,
                value: <strong className="text-base">{fmtDec(benchmark.ter * 100, 2)}%</strong>,
              },
              {
                label: <><span className="block text-foreground font-bold">Valutazione</span>{terDiff > 0 ? `+${fmtDec(terDiff * 100, 2)}pp sopra` : `${fmtDec(terDiff * 100, 2)}pp sotto`}</>,
                value: <strong className="text-base">{terStatus}</strong>,
              },
            ]}
          />
        </div>
      </div>

      {/* Impatto Storico */}
      <div className="mt-10 print:break-inside-avoid">
        <h3 className="text-xl font-bold">Impatto storico</h3>
        <div className="px-panel mt-4 px-4 py-2 sm:px-6 max-w-3xl">
          <ResultRows
            rows={[
              {
                label: <span className="text-foreground font-bold">Spese totali pagate</span>,
                value: <strong className="text-base">−{fmtEur.format(costImpact.feesPaid)}</strong>,
                tone: 'loss',
              },
              {
                label: <><span className="block text-foreground font-bold">Capitale perso</span>Se investite, le spese sarebbero cresciute a questo valore</>,
                value: <strong className="text-xl">{fmtEur.format(costImpact.lostCapital)}</strong>,
                tone: 'loss',
              },
              {
                label: <span className="pl-4 block">di cui spese dirette</span>,
                value: <>{fmtEur.format(costImpact.feesPaid)} <span className="text-muted-foreground">({fmtDec((costImpact.feesPaid / costImpact.lostCapital) * 100, 0)}%)</span></>,
              },
              {
                label: <span className="pl-4 block">di cui rendimento mancato</span>,
                value: <>{fmtEur.format(costImpact.missedReturn)} <span className="text-muted-foreground">({fmtDec((costImpact.missedReturn / costImpact.lostCapital) * 100, 0)}%)</span></>,
              },
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
          Il "capitale perso" include sia le spese pagate che il rendimento che avresti ottenuto
          investendo quegli importi.
        </p>
      </div>

      {/* Proiezione Futura */}
      <div className="mt-10">
        <h3 className="text-xl font-bold">Proiezione costi (30 anni)</h3>
        <div className="px-panel mt-4 px-4 py-4 sm:px-6 sm:py-5 print:break-inside-avoid">
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {scenario(`Con TER attuale (${fmtDec(ter * 100, 2)}%)`, currentScenario)}
            {scenario(`Con TER ottimizzato (${fmtDec(optimizedTER * 100, 2)}%)`, optimizedScenario)}
          </div>
          {potentialSavings > 1000 && (
            <p className="mt-4 text-lg font-bold">
              Riducendo i costi potresti avere {fmtEurRound.format(potentialSavings)} in più
              tra 30 anni!
            </p>
          )}
        </div>

        {potentialSavings > 1000 && (
        <div className="px-panel mt-5 px-2 py-4 sm:px-4 print:hidden">
          <ul className="px-2 pb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {LINEE.map(l => (
              <li key={l.key} className="flex items-center gap-2">
                <LineSwatch color={l.color} dashed={l.dashed} />
                {l.key}
              </li>
            ))}
          </ul>
          <div role="img" aria-label="Grafico: proiezione costi futuri">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={projectionData} margin={{ top: 8, right: 20, bottom: 0, left: 0 }}>
                <CartesianGrid stroke={NEBBIA} vertical={false} />
                <XAxis
                  dataKey="anno"
                  tickFormatter={v => (v === 0 ? 'Oggi' : `+${v}`)}
                  interval={wide ? 4 : 9}
                  tick={AXIS_TICK}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, projY.top]}
                  ticks={projY.ticks}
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
        )}

        <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
          Proiezione basata su: contributi annui medi di {fmtEurRound.format(avgAnnualContribution)},
          rendimento {fmtDec(results.xirr * 100, 1)}% annuo. I valori sono indicativi.
        </p>
      </div>

      {/* Evoluzione Spese */}
      <div className="mt-10 print:break-inside-avoid">
        <h3 className="text-xl font-bold">Evoluzione spese anno per anno</h3>
        <div className="px-panel mt-4 px-2 py-4 sm:px-4" role="img" aria-label="Grafico: spese pagate per anno">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={feesChartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke={NEBBIA} />
              <XAxis dataKey="year" tick={AXIS_TICK} axisLine={false} tickLine={false} />
              <YAxis
                domain={[0, feesY.top]}
                ticks={feesY.ticks}
                tickFormatter={tickY}
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                width={64}
              />
              <Tooltip content={<ChartTooltip labelPrefix="" colorProp="fill" />} cursor={{ fill: NEBBIA, fillOpacity: 0.5 }} />
              <Bar dataKey="Spese" fill={ROSSO} radius={0} maxBarSize={32} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {results.yearRows.length > 1 && (
          <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
            Trend: le spese crescono proporzionalmente al patrimonio investito
            {avgCapital > 0 &&
              ` (${fmtDec((Math.abs(results.totalFees) / avgCapital / results.years) * 100, 2)}% annuo)`}
          </p>
        )}
      </div>
    </>
  )
}
