import * as React from 'react'
import { parseXls, type Transaction } from '@/lib/parseXls'
import { readExcel } from '@/lib/readExcel'
import { computeXirr } from '@/lib/xirr'
import { parseItalianInput } from '@/lib/parse'
import { fmtDec, fmtEur } from '@/lib/formatters'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/field'
import { ResultRows } from '@/components/ui/result-rows'
import { SectionTitle } from '@/components/ui/section-title'
import { ContributionsChart } from '@/components/ContributionsChart'
import { ForecastChart, type Flow } from '@/components/ForecastChart'
import { CostAnalysis } from '@/components/CostAnalysis'
import { type ContributionColumn } from '@/lib/providerConfig'
import { cn } from '@/lib/utils'

interface Props {
  file: File
  flow: Flow
  columns: ContributionColumn[]
  parser?: (rows: string[][]) => Transaction[]
}

interface YearRow {
  year: number
  count: number
  aderente: number
  azienda: number
  tfr: number
  altro: number
  fees: number
  net: number
}

interface Results {
  xirr: number
  xirrNoAzienda: number
  totalAderente: number
  totalAzienda: number
  totalTfr: number
  totalAltro: number
  totalFees: number
  firstDate: Date
  lastDate: Date
  years: number
  yearRows: YearRow[]
  transactionCount: number
  currentValue: number
}

const fmtDate = new Intl.DateTimeFormat('it-IT')

export function CagrCalculator({ file, flow, columns, parser = parseXls }: Props) {
  const [portfolioValue, setPortfolioValue] = React.useState('')
  const [results, setResults] = React.useState<Results | null>(null)
  const [error, setError]     = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    setResults(null)
    setError(null)
  }, [file])

  async function calculate() {
    setError(null)
    setResults(null)

    const currentValue = parseItalianInput(portfolioValue)
    if (isNaN(currentValue) || currentValue <= 0) {
      setError('Inserisci un valore attuale del portafoglio valido (es. 15.000,00).')
      return
    }

    setLoading(true)
    try {
      const rows = await readExcel(file)
      const transactions = parser(rows)

      if (transactions.length === 0) {
        throw new Error('Nessuna transazione trovata nel file. Verifica il formato.')
      }

      transactions.sort((a, b) => a.dataOperazione.getTime() - b.dataOperazione.getTime())

      const firstDate    = transactions[0].dataOperazione
      const lastDate     = transactions[transactions.length - 1].dataOperazione
      const terminalDate = new Date() > lastDate ? new Date() : lastDate
      const years        = (terminalDate.getTime() - firstDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000)

      if (years <= 0) {
        throw new Error('Intervallo temporale troppo breve per calcolare il rendimento.')
      }

      const cashFlows = transactions
        .filter(t => t.net !== 0)
        .map(t => ({ amount: -t.net, date: t.dataOperazione }))
      cashFlows.push({ amount: currentValue, date: terminalDate })
      const rate = computeXirr(cashFlows)

      const cashFlowsNoAzienda = transactions
        .filter(t => (t.importoLordoAderente + t.tfr + t.altro + t.quotaSpese) !== 0)
        .map(t => ({
          amount: -(t.importoLordoAderente + t.tfr + t.altro + t.quotaSpese),
          date: t.dataOperazione,
        }))
      cashFlowsNoAzienda.push({ amount: currentValue, date: terminalDate })
      const rateNoAzienda = computeXirr(cashFlowsNoAzienda)

      const totalAderente = transactions.reduce((s, t) => s + t.importoLordoAderente, 0)
      const totalAzienda  = transactions.reduce((s, t) => s + t.importoLordoAzienda, 0)
      const totalTfr      = transactions.reduce((s, t) => s + t.tfr, 0)
      const totalAltro    = transactions.reduce((s, t) => s + t.altro, 0)
      const totalFees     = transactions.reduce((s, t) => s + t.quotaSpese, 0)

      const byYear = new Map<number, YearRow>()
      for (const t of transactions) {
        const year = t.dataOperazione.getFullYear()
        const row = byYear.get(year) ?? { year, count: 0, aderente: 0, azienda: 0, tfr: 0, altro: 0, fees: 0, net: 0 }
        row.count    += 1
        row.aderente += t.importoLordoAderente
        row.azienda  += t.importoLordoAzienda
        row.tfr      += t.tfr
        row.altro    += t.altro
        row.fees     += t.quotaSpese
        row.net      += t.net
        byYear.set(year, row)
      }

      setResults({
        xirr: rate,
        xirrNoAzienda: rateNoAzienda,
        totalAderente,
        totalAzienda,
        totalTfr,
        totalAltro,
        totalFees,
        firstDate,
        lastDate,
        years,
        yearRows: Array.from(byYear.values()).sort((a, b) => a.year - b.year),
        transactionCount: transactions.length,
        currentValue,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore sconosciuto durante il calcolo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="mt-6 print:hidden">
        <Field
          id="portfolio-value"
          label="Valore attuale del portafoglio (€)"
          hint="Usa il formato italiano: punto come separatore migliaia, virgola come decimale."
        >
          <div className="flex flex-wrap items-center gap-3">
            <Input
              id="portfolio-value"
              value={portfolioValue}
              onChange={e => setPortfolioValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') calculate() }}
              inputMode="decimal"
              placeholder="es. 15.000,00"
              className="max-w-xs"
              aria-describedby="portfolio-value-hint"
              aria-invalid={error ? true : undefined}
            />
            <Button onClick={calculate} disabled={loading} className="h-11">
              {loading ? 'Calcolo…' : 'Calcola Rendimento'}
            </Button>
          </div>
        </Field>

        {error && (
          <p role="alert" className="mt-3 font-bold text-destructive max-w-[65ch]">
            {error}
          </p>
        )}
      </div>

      {results && <ResultsPanel results={results} flow={flow} columns={columns} />}
    </>
  )
}

const pct = (r: number, digits: number) => `${fmtDec(r * 100, digits)}%`

/** Stacking-table cell: a right-aligned cell from 640px, a label/value pair below. */
const CELL =
  'sm:px-3 sm:py-2.5 sm:text-right max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-0.5 max-sm:before:text-muted-foreground max-sm:before:text-sm max-sm:before:font-normal max-sm:before:content-[attr(data-label)]'

function ResultsPanel({ results, flow, columns }: { results: Results; flow: Flow; columns: ContributionColumn[] }) {
  const forecastRow = React.useMemo(() => {
    const prevYear = new Date().getFullYear() - 1
    return results.yearRows.find(r => r.year === prevYear) ?? results.yearRows[results.yearRows.length - 1]
  }, [results.yearRows])

  const totals: Record<ContributionColumn['key'], number> = {
    aderente: results.totalAderente,
    azienda:  results.totalAzienda,
    tfr:      results.totalTfr,
    altro:    results.totalAltro,
  }
  const totalInvested = columns.reduce((s, col) => s + totals[col.key], 0)

  const totalReturn = results.currentValue - totalInvested
  const tuoCosto = results.totalAderente + results.totalTfr
  const totalReturnBonus = results.currentValue - tuoCosto
  const fees = Math.abs(results.totalFees)

  const exportDate = new Intl.DateTimeFormat('it-IT', { dateStyle: 'long' }).format(new Date())

  return (
    <>
      {/* Print header — visible only when printing */}
      <div className="hidden print:flex print:items-center print:gap-3 print:pb-4 print:border-b print:border-border">
        <img src="/gennaro-logo.png" alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
        <div>
          <p className="text-lg font-bold leading-tight">Gennaro — Rendimento Fondo Pensione</p>
          <p className="text-sm text-muted-foreground">Report generato il {exportDate}</p>
        </div>
      </div>

      {/* Risultati */}
      <section aria-labelledby="risultati" className="mt-16 print:mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <SectionTitle id="risultati">Risultati</SectionTitle>
          <button
            type="button"
            onClick={() => window.print()}
            className="font-bold text-primary underline underline-offset-4 hover:decoration-2 print:hidden"
          >
            Esporta PDF
          </button>
        </div>

        <div className="px-panel mt-5 px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
          <div>
            <h3 className="text-lg font-bold">Tasso di crescita medio annuo</h3>
            <p className={cn('mt-1 text-display leading-tight font-bold', results.xirr < 0 && 'text-destructive')} aria-live="polite">
              {pct(results.xirr, 2)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">per anno — tutti i contributi</p>
            <p className="mt-4 text-sm text-muted-foreground max-w-[50ch]">
              Il tasso di crescita medio annuo misura quanto è cresciuto il tuo investimento ogni anno in media. In pratica ti dice: «se ogni anno il mio fondo fosse cresciuto sempre della stessa percentuale, di quanto sarebbe cresciuto?». Più è alto, meglio ha reso il tuo fondo nel tempo.
            </p>
          </div>
          <ResultRows
            rows={[
              {
                label: <><span className="block text-foreground font-bold">Totale versato</span>{results.transactionCount} operazioni</>,
                value: <strong className="text-base">{fmtEur.format(totalInvested)}</strong>,
              },
              {
                label: <><span className="block text-foreground font-bold">Rendimento totale</span>valore attuale − totale versato</>,
                value: <strong className="text-base">{fmtEur.format(totalReturn)} <span className="font-normal">({pct(totalReturn / totalInvested, 1)})</span></strong>,
                tone: totalReturn < 0 ? 'loss' : undefined,
              },
              {
                label: <><span className="block text-foreground font-bold">Spese totali</span>commissioni e costi sul totale versato</>,
                value: <strong className="text-base">−{fmtEur.format(fees)} <span className="font-normal">({pct(fees / totalInvested, 2)})</span></strong>,
                tone: 'loss',
              },
              {
                label: <><span className="block text-foreground font-bold">Durata</span>{fmtDate.format(results.firstDate)} → {fmtDate.format(results.lastDate)}</>,
                value: <strong className="text-base">{fmtDec(results.years, 1)} anni</strong>,
              },
            ]}
          />
        </div>
      </section>

      {/* Riepilogo per anno */}
      <section aria-labelledby="riepilogo" className="mt-16 print:mt-8">
        <SectionTitle id="riepilogo">Riepilogo per anno</SectionTitle>
        <div className="px-panel mt-5 px-3 py-3 sm:px-4 overflow-x-auto">
          {/* One table; below 640px each year stacks into label/value pairs. */}
          <table className="w-full text-sm border-collapse tabular-nums max-sm:block">
            <thead className="max-sm:sr-only">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-bold">Anno</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Op.</th>
                {columns.map(col => (
                  <th key={col.key} scope="col" className="px-3 py-2 text-right font-bold">{col.label}</th>
                ))}
                <th scope="col" className="px-3 py-2 text-right font-bold">Spese</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Netto</th>
              </tr>
            </thead>
            <tbody className="max-sm:flex max-sm:flex-col max-sm:gap-5">
              {results.yearRows.map(row => (
                <tr key={row.year} className="sm:border-t sm:border-border max-sm:block">
                  <th scope="row" className="px-0 sm:px-3 py-0 sm:py-2.5 text-left font-bold max-sm:block max-sm:pb-1 max-sm:text-base">{row.year}</th>
                  <td data-label="Operazioni" className={cn(CELL, 'text-muted-foreground')}>{row.count}</td>
                  {columns.map(col => (
                    <td key={col.key} data-label={col.label} className={CELL}>
                      {row[col.key] !== 0 ? fmtEur.format(row[col.key]) : '—'}
                    </td>
                  ))}
                  <td data-label="Spese" className={cn(CELL, row.fees !== 0 && 'text-destructive')}>
                    {row.fees !== 0 ? `−${fmtEur.format(Math.abs(row.fees))}` : '—'}
                  </td>
                  <td data-label="Netto" className={cn(CELL, 'font-bold')}>{fmtEur.format(row.net)}</td>
                </tr>
              ))}
              <tr className="sm:border-t sm:border-border max-sm:block">
                <th scope="row" className="px-0 sm:px-3 py-0 sm:py-2.5 text-left font-bold max-sm:block max-sm:pb-1 max-sm:text-base">Totale</th>
                <td data-label="Operazioni" className={cn(CELL, 'font-bold')}>{results.transactionCount}</td>
                {columns.map(col => (
                  <td key={col.key} data-label={col.label} className={cn(CELL, 'font-bold')}>{fmtEur.format(totals[col.key])}</td>
                ))}
                <td data-label="Spese" className={cn(CELL, 'font-bold text-destructive')}>−{fmtEur.format(fees)}</td>
                <td data-label="Netto" className={cn(CELL, 'font-bold')}>{fmtEur.format(totalInvested + results.totalFees)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Contributi per anno */}
      <section aria-labelledby="contributi" className="mt-16 print:mt-8 print:break-inside-avoid">
        <SectionTitle id="contributi">Contributi per anno</SectionTitle>
        <ContributionsChart yearRows={results.yearRows} columns={columns} />
      </section>

      {/* Proiezione futura */}
      <section aria-labelledby="proiezione" className="mt-16 print:mt-8">
        <SectionTitle id="proiezione">Proiezione futura</SectionTitle>
        <ForecastChart
          flow={flow}
          defaultAderente={forecastRow.aderente}
          defaultAzienda={forecastRow.azienda}
          defaultTfr={forecastRow.tfr}
          defaultRate={results.xirr}
        />
      </section>

      {/* Bonus */}
      <section aria-labelledby="bonus" className="mt-16 print:mt-8 print:break-inside-avoid">
        <SectionTitle id="bonus">Bonus</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Questo tasso di crescita medio annuo esclude il contributo del datore di lavoro dal costo base, perché quel denaro non è mai uscito dal tuo portafoglio:
          nel momento in cui versi la tua quota, l'azienda aggiunge immediatamente la propria — <strong className="text-foreground">soldi gratis</strong> che entrano in automatico.
          Il risultato mostra quanto rende il capitale che hai <em>davvero</em> speso di tasca tua.
        </p>
        <div className="px-panel mt-5 px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
          <div>
            <h3 className="text-lg font-bold">Tasso di crescita senza azienda</h3>
            <p className={cn('mt-1 text-display leading-tight font-bold', results.xirrNoAzienda < 0 && 'text-destructive')}>
              {pct(results.xirrNoAzienda, 2)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">per anno — solo tuo costo</p>
          </div>
          <ResultRows
            rows={[
              {
                label: <><span className="block text-foreground font-bold">Rendimento sul tuo costo</span>valore attuale − (tuo contributo + TFR)</>,
                value: <strong className="text-base">{fmtEur.format(totalReturnBonus)} <span className="font-normal">({pct(totalReturnBonus / tuoCosto, 1)})</span></strong>,
                tone: totalReturnBonus < 0 ? 'loss' : undefined,
              },
              {
                label: <><span className="block text-foreground font-bold">Contributo azienda</span>non contato come tuo costo</>,
                value: <strong className="text-base">{fmtEur.format(results.totalAzienda)}</strong>,
              },
              {
                label: <><span className="block text-foreground font-bold">Tuo contributo</span>versamenti aderente</>,
                value: <strong className="text-base">{fmtEur.format(results.totalAderente)}</strong>,
              },
              {
                label: <><span className="block text-foreground font-bold">TFR versato</span>trattamento fine rapporto</>,
                value: <strong className="text-base">{fmtEur.format(results.totalTfr)}</strong>,
              },
            ]}
          />
        </div>
      </section>

      {/* Analisi costi */}
      <section aria-labelledby="costi" className="mt-16 print:mt-8">
        <SectionTitle id="costi">Analisi costi</SectionTitle>
        <CostAnalysis results={results} flow={flow} />
      </section>
    </>
  )
}
