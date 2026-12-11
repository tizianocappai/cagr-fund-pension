import * as React from 'react'
import { useMeta } from '@/lib/useMeta'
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
import { ChartTooltip } from '@/components/ui/chart-tooltip'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { SectionTitle } from '@/components/ui/section-title'
import { Field } from '@/components/ui/field'
import { ResultRows } from '@/components/ui/result-rows'
import { PageDialog } from '@/components/PageDialog'
import { cn } from '@/lib/utils'
import { fmtEurRound, fmtPct1, niceTicks, tickY } from '@/lib/formatters'
import { parseEur, parseRate } from '@/lib/parse'
import { useWide } from '@/lib/useWide'
import { AZZURRO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'

// ── IRPEF 2026 ────────────────────────────────────────────────────────────────

interface IrpefResult {
  tax: number
  effectiveRate: number
  marginalRate: number
  brackets: { label: string; base: number; rate: number; tax: number }[]
}

function calcIrpef(income: number): IrpefResult {
  if (income <= 0) return { tax: 0, effectiveRate: 0, marginalRate: 0.23, brackets: [] }

  const brackets: IrpefResult['brackets'] = []
  let remaining = income
  let tax = 0

  if (remaining > 50_000) {
    const base = remaining - 50_000
    const t = base * 0.43
    brackets.unshift({ label: 'Oltre 50.000 €', base, rate: 0.43, tax: t })
    tax += t
    remaining = 50_000
  }
  if (remaining > 28_000) {
    const base = remaining - 28_000
    const t = base * 0.33
    brackets.unshift({ label: '28.001 – 50.000 €', base, rate: 0.33, tax: t })
    tax += t
    remaining = 28_000
  }
  {
    const base = remaining
    const t = base * 0.23
    brackets.unshift({ label: 'Fino a 28.000 €', base, rate: 0.23, tax: t })
    tax += t
  }

  const marginalRate = income > 50_000 ? 0.43 : income > 28_000 ? 0.33 : 0.23

  return { tax, effectiveRate: tax / income, marginalRate, brackets }
}

/**
 * TFR tax: Italian "tassazione separata".
 * The effective rate is computed by applying IRPEF to TFR_totale / years
 * (the "base imponibile per anno di servizio"), then treating that rate as flat.
 */
function calcTfrTax(tfrGross: number, years: number): number {
  if (years <= 0 || tfrGross <= 0) return 0
  const annualBase = tfrGross / years
  const { effectiveRate } = calcIrpef(annualBase)
  return tfrGross * effectiveRate
}

/**
 * Pension fund payout tax (tassazione agevolata).
 * Rate = 15% for up to 15 years, then −0.3% per extra year, floor 9% at 35+ years.
 */
function calcFpTaxRate(years: number): number {
  return Math.max(0.09, 0.15 - Math.max(0, years - 15) * 0.003)
}

function calcFpTax(fpGross: number, years: number): number {
  return fpGross * calcFpTaxRate(years)
}

// ── Elementi del mondo ────────────────────────────────────────────────────────


/** One-line growth chart: azzurro 3px, no legend (the section title names the line). */
function GrowthChart({ data, dataKey, label }: { data: { anno: number }[]; dataKey: string; label: string }) {
  const wide = useWide()
  const last = data[data.length - 1] as Record<string, number>
  const y = niceTicks(last[dataKey] ?? 0)
  return (
    <div role="img" aria-label={label}>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 20, bottom: 0, left: 0 }}>
          <CartesianGrid stroke={NEBBIA} vertical={false} />
          <XAxis
            dataKey="anno"
            tickFormatter={v => (v === 0 ? 'Oggi' : `+${v}`)}
            interval={wide ? 4 : 9}
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
          />
          <YAxis domain={[0, y.top]} ticks={y.ticks} tickFormatter={tickY} tick={AXIS_TICK} axisLine={false} tickLine={false} width={64} />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: BORDO }} />
          <Line type="monotone" dataKey={dataKey} stroke={AZZURRO} strokeWidth={3} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// ── TFR simulation ────────────────────────────────────────────────────────────

interface TfrProps {
  ral: number
  years: number
  inflazione: string
  setInflazione: (v: string) => void
}

const TfrSection = React.memo(function TfrSection({ ral, years, inflazione, setInflazione }: TfrProps) {
  const infRate = parseRate(inflazione)
  const tfrRate = 0.015 + 0.75 * infRate
  const accrual = ral / 13.5

  const data = React.useMemo(() => {
    const points: { anno: number; 'TFR accantonato': number }[] = [{ anno: 0, 'TFR accantonato': 0 }]
    let balance = 0
    for (let y = 1; y <= years; y++) {
      balance = (balance + accrual) * (1 + tfrRate)
      points.push({ anno: y, 'TFR accantonato': Math.round(balance) })
    }
    return points
  }, [accrual, tfrRate, years])

  const finalValue  = data[data.length - 1]['TFR accantonato']
  const rateDisplay = (tfrRate * 100).toLocaleString('it-IT', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
  const infDisplay  = (infRate  * 100).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  const tfrTax     = calcTfrTax(finalValue, years)
  const tfrNetto   = finalValue - tfrTax
  const tfrTaxRate = finalValue > 0 ? tfrTax / finalValue : 0

  return (
    <>
      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,19rem)_1fr] sm:items-start">
        <Field id="tfr-inf" label="Inflazione ISTAT FOI (%)" hint="Valore FOI ISTAT dicembre 2024: ~1,1%">
          <Input
            id="tfr-inf"
            value={inflazione}
            onChange={e => setInflazione(e.target.value)}
            inputMode="decimal"
            placeholder="1,1"
            aria-describedby="tfr-inf-hint"
          />
        </Field>
        <div className="sm:pt-8">
          <p className="text-sm leading-relaxed">
            Tasso di rivalutazione TFR applicato:{' '}
            <strong>1,5% + 75% × {infDisplay}% = {rateDisplay}%</strong> annuo
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Accantonamento annuo lordo (RAL ÷ 13,5)</p>
          <p className="text-xl font-bold">{fmtEurRound.format(Math.round(accrual))}</p>
        </div>
      </div>

      <div className="px-panel mt-6 px-2 py-4 sm:px-4">
        <GrowthChart data={data} dataKey="TFR accantonato" label="Grafico: crescita del TFR nel tempo" />
        <div className="mt-4 px-2 sm:px-0">
          <ResultRows
            rows={[
              { label: `TFR lordo dopo ${years} anni`, value: fmtEurRound.format(finalValue) },
              { label: `Tassazione separata stimata (${fmtPct1(tfrTaxRate)})`, value: `−${fmtEurRound.format(tfrTax)}`, tone: 'loss' },
              { label: 'TFR netto stimato', value: fmtEurRound.format(tfrNetto), tone: 'result' },
            ]}
          />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
        La tassazione separata è stimata applicando gli scaglioni IRPEF 2026 alla quota annua (TFR ÷ anni di servizio).
        Il calcolo è indicativo e non tiene conto di detrazioni o addizionali regionali/comunali.
      </p>
    </>
  )
})

// ── FP simulation ─────────────────────────────────────────────────────────────

interface FpProps {
  ral: number
  years: number
  rendimento: string
  setRendimento: (v: string) => void
  quotaAderente: string
  setQuotaAderente: (v: string) => void
  quotaAzienda: string
  setQuotaAzienda: (v: string) => void
  ulterioreContributo: string
  setUlterioreContributo: (v: string) => void
}

const FpSection = React.memo(function FpSection({ ral, years, rendimento, setRendimento, quotaAderente, setQuotaAderente, quotaAzienda, setQuotaAzienda, ulterioreContributo, setUlterioreContributo }: FpProps) {
  const r           = parseRate(rendimento)
  const pctAderente = parseRate(quotaAderente)
  const pctAzienda  = parseRate(quotaAzienda)
  const extraAnnuo  = parseEur(ulterioreContributo)

  const tfrAnnuo   = ral / 13.5
  const aderAnnuo  = ral * pctAderente
  const aziAnnuo   = ral * pctAzienda
  const totalAnnuo = tfrAnnuo + aderAnnuo + aziAnnuo + extraAnnuo

  const data = React.useMemo(() => {
    const points: { anno: number; 'Fondo pensione': number }[] = [{ anno: 0, 'Fondo pensione': 0 }]
    let balance = 0
    for (let y = 1; y <= years; y++) {
      balance = (balance + totalAnnuo) * (1 + r)
      points.push({ anno: y, 'Fondo pensione': Math.round(balance) })
    }
    return points
  }, [totalAnnuo, r, years])

  const finalValue = data[data.length - 1]['Fondo pensione']
  const rDisplay   = (r * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 2 })

  const fpTax      = calcFpTax(finalValue, years)
  const fpNetto    = finalValue - fpTax
  const fpTaxRate  = calcFpTaxRate(years)
  const pctRal = (v: number) => (v * 100).toLocaleString('it-IT', { maximumFractionDigits: 2 })

  return (
    <>
      <div className="mt-5 grid grid-cols-2 items-end gap-x-4 gap-y-5 max-w-xl">
        <Field id="fp-rendimento" label="Rendimento annuo (%)">
          <Input id="fp-rendimento" value={rendimento} onChange={e => setRendimento(e.target.value)} inputMode="decimal" placeholder="3" />
        </Field>
        <Field id="fp-aderente" label="Quota aderente (% RAL)">
          <Input id="fp-aderente" value={quotaAderente} onChange={e => setQuotaAderente(e.target.value)} inputMode="decimal" placeholder="1,2" />
        </Field>
        <Field id="fp-azienda" label="Quota azienda (% RAL)">
          <Input id="fp-azienda" value={quotaAzienda} onChange={e => setQuotaAzienda(e.target.value)} inputMode="decimal" placeholder="2" />
        </Field>
        <Field id="fp-extra" label="Ulteriore contributo annuale (€)">
          <Input id="fp-extra" value={ulterioreContributo} onChange={e => setUlterioreContributo(e.target.value)} inputMode="decimal" placeholder="5.300" />
        </Field>
      </div>
      <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
        Non sai quale rendimento usare? Consulta i rendimenti ufficiali per fondo e comparto sul sito{' '}
        <a href="https://www.covip.it/per-gli-operatori/fondi-pensione/costi-e-rendimenti-dei-fondi-pensione/elenco-dei-rendimenti" target="_blank" rel="noopener noreferrer">
          COVIP — Elenco dei rendimenti
        </a>.
      </p>

      <div className="mt-5 max-w-xl text-sm">
        <p className="text-muted-foreground">Versamento annuo totale</p>
        <p className="text-xl font-bold">{fmtEurRound.format(Math.round(totalAnnuo))}</p>
        <ul className="mt-1 flex flex-col gap-0.5 text-muted-foreground">
          <li>TFR: {fmtEurRound.format(Math.round(tfrAnnuo))} (RAL ÷ 13,5)</li>
          <li>Aderente: {fmtEurRound.format(Math.round(aderAnnuo))} ({pctRal(pctAderente)}% RAL)</li>
          <li>Azienda: {fmtEurRound.format(Math.round(aziAnnuo))} ({pctRal(pctAzienda)}% RAL)</li>
          {extraAnnuo > 0 && <li>Ulteriore contributo: {fmtEurRound.format(Math.round(extraAnnuo))}</li>}
        </ul>
      </div>

      <div className="px-panel mt-6 px-2 py-4 sm:px-4">
        <GrowthChart data={data} dataKey="Fondo pensione" label="Grafico: crescita del fondo pensione nel tempo" />
        <div className="mt-4 px-2 sm:px-0">
          <ResultRows
            rows={[
              { label: `Capitale lordo dopo ${years} anni (rendimento ${rDisplay}%)`, value: fmtEurRound.format(finalValue) },
              {
                label: `Tassazione agevolata (${fmtPct1(fpTaxRate)}${years <= 15 ? ' — max, meno di 15 anni' : years >= 35 ? ' — min, 35+ anni' : ` — 15% − 0,3% × ${years - 15} anni = ${fmtPct1(fpTaxRate)}`})`,
                value: `−${fmtEurRound.format(fpTax)}`,
                tone: 'loss',
              },
              { label: 'Capitale netto stimato', value: fmtEurRound.format(fpNetto), tone: 'result' },
            ]}
          />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
        Tassazione agevolata: 15% fino a 15 anni di adesione, poi −0,3% per ogni anno aggiuntivo, minimo 9% oltre i 35 anni.
        Il calcolo è indicativo e si applica alla prestazione in capitale a scadenza.
      </p>
    </>
  )
})

// ── Simulation helpers (shared with recap) ────────────────────────────────────

function simulateTfr(ral: number, years: number, infRate: number): number {
  const tfrRate = 0.015 + 0.75 * infRate
  const accrual = ral / 13.5
  let v = 0
  for (let y = 1; y <= years; y++) v = (v + accrual) * (1 + tfrRate)
  return Math.round(v)
}

function simulateFp(ral: number, years: number, r: number, pctAderente: number, pctAzienda: number, extra: number): number {
  const totalAnnuo = ral / 13.5 + ral * pctAderente + ral * pctAzienda + extra
  let v = 0
  for (let y = 1; y <= years; y++) v = (v + totalAnnuo) * (1 + r)
  return Math.round(v)
}

// ── Page ──────────────────────────────────────────────────────────────────────

const SEZIONI: DialogMenuItem[] = [
  { href: '#dati', question: 'Quanto guadagna Gennaro?', hint: 'RAL e IRPEF' },
  { href: '#tfr', question: 'E se lascio il TFR in azienda?', hint: 'TFR in azienda' },
  { href: '#fondo', question: 'E se lo verso nel fondo?', hint: 'Fondo pensione' },
  { href: '#riepilogo', question: 'Chi vince?', hint: 'Riepilogo' },
]

export default function FpVsTfr() {
  useMeta(
    'TFR in azienda o fondo pensione? Confronto netto',
    'Confronta il netto finale del TFR lasciato in azienda con il capitale accumulato nel fondo pensione. Calcolo con tassazione IRPEF 2026, tassazione separata TFR e aliquota agevolata fondo pensione.',
  )
  const [ralInput,  setRalInput]  = React.useState('30.000')
  const [anniInput, setAnniInput] = React.useState('30')

  const [inflazione,          setInflazione]          = React.useState('1,1')
  const [rendimento,          setRendimento]          = React.useState('3')
  const [quotaAderente,       setQuotaAderente]       = React.useState('1,2')
  const [quotaAzienda,        setQuotaAzienda]        = React.useState('2')
  const [ulterioreContributo, setUlterioreContributo] = React.useState('')

  const ral   = parseEur(ralInput) || 30_000
  const years = Math.min(Math.max(1, parseInt(anniInput) || 30), 50)

  const extra = parseEur(ulterioreContributo)

  React.useEffect(() => {
    const aderAnnuo = ral * parseRate(quotaAderente)
    const aziAnnuo  = ral * parseRate(quotaAzienda)
    const residuo = Math.max(0, Math.round(5300 - aderAnnuo - aziAnnuo))
    setUlterioreContributo(residuo.toLocaleString('it-IT', { useGrouping: 'always' }))
  }, [ral, quotaAderente, quotaAzienda])

  const tfrFinal = simulateTfr(ral, years, parseRate(inflazione))
  const fpFinal  = simulateFp(ral, years, parseRate(rendimento), parseRate(quotaAderente), parseRate(quotaAzienda), extra)

  const tfrVersato = Math.round((ral / 13.5) * years)
  const fpVersato  = Math.round((ral / 13.5 + ral * parseRate(quotaAderente) + ral * parseRate(quotaAzienda) + extra) * years)

  const irpef         = calcIrpef(ral)
  const tfrNettoFinal = tfrFinal - calcTfrTax(tfrFinal, years)
  const fpNettoFinal  = fpFinal  - calcFpTax(fpFinal, years)

  const diff    = fpNettoFinal - tfrNettoFinal
  const diffPct = tfrNettoFinal > 0 ? (diff / tfrNettoFinal) * 100 : null
  const diffTone = diff >= 0 ? 'text-primary' : 'text-destructive'

  const riepilogo = [
    { nome: 'TFR in azienda', versato: tfrVersato, lordo: tfrFinal, netto: tfrNettoFinal },
    { nome: 'Fondo pensione', versato: fpVersato, lordo: fpFinal, netto: fpNettoFinal },
  ]
  const cell = 'sm:px-3 sm:py-2.5 sm:text-right max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-0.5 max-sm:before:text-muted-foreground max-sm:before:content-[attr(data-label)]'

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Tengo il TFR in azienda o lo verso nel fondo?"
        lead="Confronta cosa succede al tuo TFR se rimane in azienda oppure viene versato nel fondo pensione."
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi vedere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <div className="mt-5 flex flex-col gap-3 text-lg leading-snug">
          <p>
            In questa pagina simuleremo due scenari. Nel primo, <strong>Gennaro decide di non avere a
            che fare con lo sbattimento di aprire un fondo pensione</strong> e decide di tenere tutto
            in azienda — il suo TFR viene accantonato e rivalutato ogni anno secondo la formula di
            legge.
          </p>
          <p>
            Nel secondo scenario invece <strong>Gennaro decide di aderire al fondo pensione</strong>,
            aggiungendo anche una quota volontaria: il TFR, la quota aderente e la quota azienda
            vengono investiti insieme e crescono al rendimento annuo del fondo.
          </p>
        </div>
      </PageDialog>

      {/* Dati di Gennaro */}
      <section aria-labelledby="dati" className="mt-16">
        <SectionTitle id="dati">I dati di Gennaro</SectionTitle>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-10 lg:items-start">
        <div>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 max-w-md">
          <Field id="ral" label="RAL di Gennaro (€)">
            <Input id="ral" value={ralInput} onChange={e => setRalInput(e.target.value)} inputMode="decimal" placeholder="30.000" aria-describedby="ral-hint" />
          </Field>
          <Field id="orizzonte" label="Anni alla pensione">
            <Input id="orizzonte" type="number" min={1} max={50} value={anniInput} onChange={e => setAnniInput(e.target.value)} />
          </Field>
        </div>
        <p id="ral-hint" className="mt-1 text-sm text-muted-foreground">
          Usa il formato italiano per la RAL: punto come separatore migliaia.
        </p>
        </div>

        {ral > 0 && (
          <div className="px-panel mt-6 lg:mt-5 px-4 py-4 sm:px-6 sm:py-5 max-w-xl lg:max-w-none">
            <h3 className="text-lg font-bold">IRPEF 2026 sulla tua RAL</h3>
            <div className="mt-2">
              <ResultRows
                rows={[
                  ...irpef.brackets
                    .filter(b => b.base > 0)
                    .map(b => ({ label: `${b.label} × ${(b.rate * 100).toFixed(0)}%`, value: fmtEurRound.format(b.tax) })),
                  { label: <strong className="text-foreground">Totale IRPEF</strong>, value: <strong>{fmtEurRound.format(irpef.tax)}</strong> },
                  { label: 'Aliquota effettiva', value: `${fmtPct1(irpef.effectiveRate)}` },
                  { label: 'Aliquota marginale', value: `${(irpef.marginalRate * 100).toFixed(0)}%` },
                  { label: 'RAL netta stimata', value: fmtEurRound.format(ral - irpef.tax), tone: 'result' },
                ]}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Stima indicativa — non include detrazioni, addizionali regionali/comunali o altri contributi.
            </p>
          </div>
        )}
        </div>
      </section>

      {/* TFR */}
      <section aria-labelledby="tfr" className="mt-16">
        <SectionTitle id="tfr">TFR in azienda</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Simulazione della crescita del TFR se resta depositato in azienda. La rivalutazione
          annua è fissata per legge a{' '}
          <strong className="text-foreground">1,5% + 75% dell'inflazione ISTAT FOI</strong>.
        </p>
        <TfrSection ral={ral} years={years} inflazione={inflazione} setInflazione={setInflazione} />
      </section>

      {/* Fondo pensione */}
      <section aria-labelledby="fondo" className="mt-16">
        <SectionTitle id="fondo">Fondo pensione</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Simulazione della crescita del capitale versato nel fondo pensione, applicando
          il rendimento annuo atteso all'intera somma (TFR + quota aderente + quota azienda).
        </p>
        <FpSection
          ral={ral}
          years={years}
          rendimento={rendimento}
          setRendimento={setRendimento}
          quotaAderente={quotaAderente}
          setQuotaAderente={setQuotaAderente}
          quotaAzienda={quotaAzienda}
          setQuotaAzienda={setQuotaAzienda}
          ulterioreContributo={ulterioreContributo}
          setUlterioreContributo={setUlterioreContributo}
        />
      </section>

      {/* Riepilogo */}
      <section aria-labelledby="riepilogo" className="mt-16">
        <SectionTitle id="riepilogo">Riepilogo</SectionTitle>

        <div className="px-panel mt-5 px-4 py-4 sm:px-6 sm:py-5">
          <h3 className="text-lg font-bold">Vantaggio fondo pensione (netto)</h3>
          <p className={cn('mt-1 text-display leading-tight font-bold', diffTone)} aria-live="polite">
            {diff >= 0 ? '+' : ''}{fmtEurRound.format(diff)}
          </p>
          {diffPct !== null && (
            <p className="text-muted-foreground">
              <strong className={diffTone}>
                {diff >= 0 ? '+' : ''}{fmtPct1(diffPct / 100)}
              </strong>{' '}
              rispetto al TFR netto in azienda
            </p>
          )}

          {/* One table; below 640px each row stacks into label/value pairs. */}
          <table className="mt-5 w-full text-sm border-collapse max-sm:block">
            <thead className="max-sm:sr-only">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-bold">Scenario</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Versato totale</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Capitale lordo</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Capitale netto</th>
                <th scope="col" className="px-3 py-2 text-right font-bold">Rendita maturata</th>
              </tr>
            </thead>
            <tbody className="max-sm:flex max-sm:flex-col max-sm:gap-5">
              {riepilogo.map(r => (
                <tr key={r.nome} className="sm:border-t sm:border-border max-sm:block">
                  <th scope="row" className="sm:px-3 sm:py-2.5 text-left font-bold max-sm:block max-sm:pb-1 max-sm:text-base">{r.nome}</th>
                  <td data-label="Versato totale" className={cell}>{fmtEurRound.format(r.versato)}</td>
                  <td data-label="Capitale lordo" className={cn(cell, 'text-muted-foreground')}>{fmtEurRound.format(r.lordo)}</td>
                  <td data-label="Capitale netto" className={cn(cell, 'font-bold')}>{fmtEurRound.format(r.netto)}</td>
                  <td data-label="Rendita maturata" className={cn(cell, r.netto - r.versato < 0 && 'text-destructive')}>{fmtEurRound.format(r.netto - r.versato)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}
