import * as React from 'react'
import { useMeta } from '@/lib/useMeta'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Input } from '@/components/ui/input'
import { PixelCursor } from '@/components/ui/pixel-cursor'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { PageDialog } from '@/components/PageDialog'
import { SectionTitle } from '@/components/ui/section-title'
import { cn } from '@/lib/utils'
import { fmtEurRound, fmtPct1, tickY } from '@/lib/formatters'
import { useWide } from '@/lib/useWide'
import { parseEur } from '@/lib/parse'
import { INK, AZZURRO, ROSSO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'
import { LineSwatch } from '@/components/ui/line-swatch'

// ── Dati storici 2010-2024 ─────────────────────────────────────────────────────
// Fonte: dati storici indicativi basati su MSCI World Net Return EUR e Bloomberg
// Euro Aggregate Government Bond Index. I rendimenti passati non garantiscono
// risultati futuri. Dati al netto delle commissioni ETF (TER).

const YEARS = [2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024] as const

// IE00B4L5Y983 — iShares Core MSCI World UCITS ETF USD Acc (IWDA.AS)
// Rendimenti annuali calcolati su NAV rettificato — fonte: Yahoo Finance (IWDA.AS)
const R_EQUITY: number[] = [
   0.1826, -0.0276,  0.1184,  0.2281,  0.2041,
   0.1032,  0.1087,  0.0749, -0.0416,  0.2958,
   0.0620,  0.3254, -0.1354,  0.1989,  0.2723,
]

// IE00B4WXJJ64 — iShares Core € Govt Bond UCITS ETF EUR Dist (IEAG.AS)
// Rendimenti annuali calcolati su NAV rettificato — fonte: Yahoo Finance (IEAG.AS)
const R_BONDS: number[] = [
  -0.0041, -0.0006,  0.0800,  0.0062,  0.1122,
   0.0160,  0.0325,  0.0038,  0.0027,  0.0577,
   0.0381, -0.0303, -0.1713,  0.0695,  0.0253,
]

// ── Profili di allocazione ────────────────────────────────────────────────────

interface Profile {
  id: string
  label: string
  equityPct: number
  bondsPct: number
  rischioLabel: string
  descrizione: string
}

const PROFILES: Profile[] = [
  {
    id: 'conservativo',
    label: 'Conservativo',
    equityPct: 0.10,
    bondsPct: 0.90,
    rischioLabel: 'Rischio basso',
    descrizione: '10% azionario globale, 90% obbligazionario governativo euro. Equivalente al comparto "garantito" o "obbligazionario" di un fondo pensione.',
  },
  {
    id: 'moderato',
    label: 'Moderato',
    equityPct: 0.30,
    bondsPct: 0.70,
    rischioLabel: 'Rischio medio-basso',
    descrizione: '30% azionario globale, 70% obbligazionario governativo euro. Equivalente al comparto "bilanciato prudente" o "obbligazionario misto".',
  },
  {
    id: 'bilanciato',
    label: 'Bilanciato',
    equityPct: 0.60,
    bondsPct: 0.40,
    rischioLabel: 'Rischio medio-alto',
    descrizione: '60% azionario globale, 40% obbligazionario governativo euro. Equivalente al comparto "bilanciato" di un fondo pensione.',
  },
  {
    id: 'dinamico',
    label: 'Dinamico',
    equityPct: 0.85,
    bondsPct: 0.15,
    rischioLabel: 'Rischio alto',
    descrizione: '85% azionario globale, 15% obbligazionario governativo euro. Equivalente al comparto "azionario" o "crescita" di un fondo pensione.',
  },
]

// ── Calcoli ───────────────────────────────────────────────────────────────────

function blended(eqPct: number, bndPct: number): number[] {
  return R_EQUITY.map((re, i) => eqPct * re + bndPct * R_BONDS[i])
}

function geometricCAGR(returns: number[]): number {
  const cum = returns.reduce((acc, r) => acc * (1 + r), 1)
  return Math.pow(cum, 1 / returns.length) - 1
}

function arithmeticMean(values: number[]): number {
  return values.reduce((a, b) => a + b, 0) / values.length
}

function stdDev(values: number[]): number {
  const m = arithmeticMean(values)
  return Math.sqrt(values.reduce((acc, v) => acc + (v - m) ** 2, 0) / values.length)
}

function simulatePac(
  annualContrib: number,
  annualRate: number,
  years: number,
  startYear: number,
): { year: number; capitale: number }[] {
  let balance = 0
  return Array.from({ length: years }, (_, i) => {
    balance = (balance + annualContrib) * (1 + annualRate)
    return { year: startYear + i, capitale: Math.max(0, balance) }
  })
}

// ── Colori dei grafici (palette del mondo) ─────────────────────────────────────



// ── Tooltip ───────────────────────────────────────────────────────────────────

function RendimentiTooltip({ active, payload, label }: {
  active?: boolean
  payload?: { value: number }[]
  label?: number
}) {
  if (!active || !payload?.length) return null
  const v = payload[0].value
  return (
    <div className="px-field px-2 py-1 text-sm min-w-28">
      <p className="font-bold">{label}</p>
      <p className={v >= 0 ? 'text-primary' : 'text-destructive'}>
        {v >= 0 ? '+' : ''}{fmtPct1(v)}
      </p>
    </div>
  )
}

function ScenariTooltip({ active, payload, label }: {
  active?: boolean
  payload?: { name: string; value: number; stroke: string }[]
  label?: number
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="px-field px-2 py-1 text-sm min-w-48">
      <p className="font-bold mb-0.5">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="flex justify-between gap-4">
          <span>{p.name}</span>
          <span>{fmtEurRound.format(p.value)}</span>
        </p>
      ))}
    </div>
  )
}

// ── Elementi del mondo ────────────────────────────────────────────────────────

/** Pixel bullet list: a 2-pixel square marks each item, as in Gennaro's promises. */
function PixelList({ children }: { children: React.ReactNode }) {
  return <ul className="flex flex-col gap-3">{children}</ul>
}

function PixelItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 bg-foreground" />
      <p>
        <strong>{title}</strong>{' '}
        <span className="text-muted-foreground">{children}</span>
      </p>
    </li>
  )
}

const FISCALITA: [string, string, string][] = [
  ['Deducibilità contributi', 'Nessuna — versamenti a carico tuo al 100%, senza sgravi IRPEF', "Deducibili fino a 5.300 € / anno dall'imponibile IRPEF"],
  ['Tassazione rendimenti', '26% su plusvalenze e dividendi (imposta sostitutiva)', '20% sui rendimenti maturati annualmente (imposta sostitutiva ridotta)'],
  ['Tassazione in uscita', '26% sulle plusvalenze al momento della vendita', '9–15% sul capitale accumulato, con aliquota che scende negli anni'],
  ['TFR', 'Non applicabile — il TFR non può essere destinato a ETF', 'Il TFR può essere destinato al fondo pensione con vantaggi fiscali'],
  ['Contributo datore di lavoro', 'Non previsto — nessun apporto aggiuntivo del datore', 'Il datore può versare una quota aggiuntiva, spesso obbligatoria'],
  ['Liquidità', 'Piena — puoi vendere in qualsiasi momento', 'Vincolata — riscatto anticipato consentito solo in casi specifici'],
]

const ETFS = [
  {
    titolo: 'Azionario globale',
    rischio: 'Rischio alto',
    nome: 'iShares Core MSCI World UCITS ETF',
    isin: 'IE00B4L5Y983',
    ter: '0,20% / anno',
    struttura: 'Accumulazione',
    replica: 'MSCI World — ~1.400 aziende in 23 paesi sviluppati',
  },
  {
    titolo: 'Obbligazionario governativo',
    rischio: 'Rischio basso',
    nome: 'iShares Core € Govt Bond UCITS ETF',
    isin: 'IE00B4WXJJ64',
    ter: '0,07% / anno',
    struttura: 'Distribuzione',
    replica: 'Bloomberg Euro Aggregate Government — titoli di stato area euro',
  },
]

const SEZIONI: DialogMenuItem[] = [
  { href: '#fiscalita', question: 'Che tasse pago con gli ETF?', hint: 'Fiscalità' },
  { href: '#mattoni', question: 'Quali ETF uso?', hint: 'I due mattoni' },
  { href: '#profilo', question: 'Quanto rischio mi prendo?', hint: 'Profilo di rischio' },
  { href: '#scenari', question: 'Quanto potrei mettere da parte?', hint: 'Scenari futuri' },
  { href: '#btp', question: 'E i BTP?', hint: 'Bonus: i BTP' },
]

// ── Componente principale ─────────────────────────────────────────────────────

export default function Alternative() {
  useMeta(
    'ETF come alternativa al fondo pensione complementare',
    'Replica i comparti del fondo pensione con due ETF a basso costo: iShares Core MSCI World (IE00B4L5Y983) e iShares Core Euro Govt Bond (IE00B4WXJJ64). Dati storici reali e scenari futuri.',
  )
  const wide = useWide()
  const [selectedId, setSelectedId] = React.useState('bilanciato')
  const [contributoInput, setContributoInput] = React.useState('200')
  const [orizzonteInput, setOrizzonteInput] = React.useState('30')

  const profile = PROFILES.find(p => p.id === selectedId) ?? PROFILES[2]
  const returns = React.useMemo(() => blended(profile.equityPct, profile.bondsPct), [profile])

  const cagrValue   = geometricCAGR(returns)
  const meanReturn  = arithmeticMean(returns)
  const sigmaReturn = stdDev(returns)
  const bestYear    = Math.max(...returns)
  const worstYear   = Math.min(...returns)
  const positiveYears = returns.filter(r => r > 0).length

  const annualBar = React.useMemo(() => YEARS.map((y, i) => ({ year: y, rendimento: returns[i] })), [returns])
  const yMax = Math.ceil(Math.max(...returns.map(Math.abs)) * 10) / 10
  const yTicks = Array.from({ length: Math.round(yMax * 20) + 1 }, (_, i) => Math.round((i * 0.1 - yMax) * 10) / 10)

  const contributo = parseEur(contributoInput) * 12  // mensile → annuale
  const orizzonte  = Math.max(1, Math.min(50, parseInt(orizzonteInput) || 30))
  const startYear  = new Date().getFullYear()

  const rPessimista = Math.max(-0.20, meanReturn - sigmaReturn)
  const rMediano    = cagrValue
  const rOttimista  = meanReturn + sigmaReturn

  const scenariData = React.useMemo(() => {
    const p = simulatePac(contributo, rPessimista, orizzonte, startYear)
    const m = simulatePac(contributo, rMediano, orizzonte, startYear)
    const o = simulatePac(contributo, rOttimista, orizzonte, startYear)
    return m.map((row, i) => ({
      year: row.year,
      pessimista: p[i].capitale,
      mediano: row.capitale,
      ottimista: o[i].capitale,
    }))
  }, [contributo, rPessimista, rMediano, rOttimista, orizzonte, startYear])

  const versatoTotale = contributo * orizzonte
  const last = scenariData[scenariData.length - 1]
  const pct = (r: number) => `${r >= 0 ? '+' : ''}${fmtPct1(r)}`

  const scenari = [
    { nome: 'Pessimista', nota: 'Media storica − 1 deviazione standard', r: rPessimista, capitale: last?.pessimista ?? 0, color: ROSSO, dashed: true },
    { nome: 'Mediano', nota: `CAGR storico 2010–2024: ${fmtPct1(cagrValue)} annuo`, r: rMediano, capitale: last?.mediano ?? 0, color: INK, dashed: false },
    { nome: 'Ottimista', nota: 'Media storica + 1 deviazione standard', r: rOttimista, capitale: last?.ottimista ?? 0, color: AZZURRO, dashed: true },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="E se facessi da solo con gli ETF?"
        lead="Un'alternativa al fondo pensione per chi vuole gestire autonomamente i propri investimenti."
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi vedere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <div className="mt-5 flex flex-col gap-3 text-lg leading-snug">
          <p>
            Il fondo pensione ha vantaggi fiscali difficili da battere: deducibilità dei contributi,
            tassazione agevolata al momento del riscatto, contributo del datore di lavoro. Se puoi
            averlo, conviene quasi sempre.
          </p>
          <p>
            Esistono però situazioni in cui il fondo pensione non è accessibile o non è la scelta
            giusta: lavoratori autonomi senza contributo aziendale, chi vuole una maggiore liquidità,
            chi preferisce non vincolare il capitale fino alla pensione. In questi casi, costruire un
            portafoglio ETF con la stessa logica di allocazione dei comparti pensionistici è una
            strategia solida.
          </p>
          <p>
            L'idea è semplice: usare due soli ETF — uno azionario globale e uno obbligazionario
            governativo — nelle stesse proporzioni dei comparti, e investire regolarmente tramite
            un piano di accumulo (PAC).
          </p>
        </div>

        <p className="mt-5 text-window-muted leading-relaxed">
          <strong className="text-window-foreground">Questo non è un consiglio di investimento.</strong>{' '}
          I rendimenti storici non garantiscono rendimenti futuri. I dati mostrati sono indicativi
          e basati su indici di riferimento. Prima di investire, valuta la tua situazione personale.
        </p>
      </PageDialog>

      {/* Fiscalità */}
      <section aria-labelledby="fiscalita" className="mt-16">
        <SectionTitle id="fiscalita">Fiscalità</SectionTitle>
        <p className="mt-3 text-lg font-bold max-w-[65ch]">Gli ETF hanno una fiscalità completamente diversa</p>
        <p className="mt-1 text-muted-foreground max-w-[65ch]">
          Investire in ETF non dà diritto ad alcuna delle agevolazioni fiscali previste per i fondi
          pensione o per il TFR. Prima di scegliere questa strada, è fondamentale conoscere le
          differenze.
        </p>
        <dl className="px-panel mt-5 px-4 py-4 flex flex-col gap-5 sm:hidden">
          {FISCALITA.map(([aspetto, etf, fondo]) => (
            <div key={aspetto} className="text-sm">
              <dt className="font-bold">{aspetto}</dt>
              <dd className="mt-1.5">
                <span className="block font-bold text-muted-foreground">ETF (fai da te)</span>
                <span className="block text-muted-foreground">{etf}</span>
              </dd>
              <dd className="mt-1.5">
                <span className="block font-bold text-muted-foreground">Fondo pensione</span>
                <span className="block text-muted-foreground">{fondo}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="px-panel mt-5 hidden sm:block">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left">
                <th scope="col" className="px-3 py-2.5 font-bold w-1/4">Aspetto fiscale</th>
                <th scope="col" className="px-3 py-2.5 font-bold">ETF (fai da te)</th>
                <th scope="col" className="px-3 py-2.5 font-bold">Fondo pensione</th>
              </tr>
            </thead>
            <tbody>
              {FISCALITA.map(([aspetto, etf, fondo]) => (
                <tr key={aspetto} className="border-t border-border align-top">
                  <th scope="row" className="px-3 py-2.5 text-left font-bold">{aspetto}</th>
                  <td className="px-3 py-2.5 text-muted-foreground">{etf}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{fondo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* I due ETF */}
      <section aria-labelledby="mattoni" className="mt-16">
        <SectionTitle id="mattoni">I due mattoni</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Due ETF a basso costo quotati su Borsa Italiana, disponibili su tutti i principali broker.
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {ETFS.map(etf => (
            <article key={etf.isin} className="px-panel px-4 py-4 sm:px-5">
              <h3 className="text-lg font-bold leading-snug">{etf.titolo}</h3>
              <p className="text-sm text-muted-foreground">{etf.rischio}</p>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                <div className="col-span-2">
                  <dt className="text-sm text-muted-foreground">Nome</dt>
                  <dd className="font-bold">{etf.nome}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-sm text-muted-foreground">ISIN</dt>
                  <dd>{etf.isin}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">TER</dt>
                  <dd>{etf.ter}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Struttura</dt>
                  <dd>{etf.struttura}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-sm text-muted-foreground">Replica</dt>
                  <dd>{etf.replica}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Selettore profilo */}
      <section aria-labelledby="profilo" className="mt-16">
        <SectionTitle id="profilo">Scegli il profilo di rischio</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Stesse allocazioni dei comparti di un fondo pensione, replicate con i due ETF.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-[15rem_1fr]">
          <fieldset className="px-window m-0 px-2 py-2 sm:px-3 grid grid-cols-2 md:grid-cols-1 content-start">
            <legend className="sr-only">Profilo di rischio</legend>
            {PROFILES.map(p => {
              const checked = selectedId === p.id
              return (
                <label
                  key={p.id}
                  className={cn(
                    'group flex items-baseline gap-3 rounded-sm px-2 py-2.5 cursor-pointer',
                    'has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-gold',
                    checked ? 'text-gold' : 'text-window-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="profilo"
                    value={p.id}
                    checked={checked}
                    onChange={() => setSelectedId(p.id)}
                    className="sr-only"
                  />
                  <PixelCursor
                    className={cn(
                      'self-center transition-opacity duration-100',
                      checked ? 'opacity-100' : 'opacity-0 group-hover:opacity-40',
                    )}
                  />
                  <span className="flex flex-col">
                    <span className="font-bold text-lg leading-snug">{p.label}</span>
                    <span className="text-sm text-window-muted">{p.rischioLabel}</span>
                  </span>
                </label>
              )
            })}
          </fieldset>

          <div className="px-panel px-4 py-4 sm:px-6 sm:py-5" aria-live="polite">
            <h3 className="text-xl font-bold">{profile.label}</h3>
            <p className="mt-1 max-w-[65ch]">{profile.descrizione}</p>

            <h4 className="mt-5 text-sm text-muted-foreground">Allocazione</h4>
            <div className="px-field mt-1.5 flex h-10">
              <div
                className="flex items-center justify-center text-sm font-bold text-primary-foreground"
                style={{ width: `${profile.equityPct * 100}%`, backgroundColor: AZZURRO }}
              >
                {(profile.equityPct * 100).toFixed(0)}%
              </div>
              <div
                className="flex items-center justify-center text-sm font-bold text-foreground"
                style={{ width: `${profile.bondsPct * 100}%`, backgroundColor: BORDO }}
              >
                {(profile.bondsPct * 100).toFixed(0)}%
              </div>
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3" style={{ backgroundColor: AZZURRO }} />
                IE00B4L5Y983 — azionario
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3" style={{ backgroundColor: BORDO }} />
                IE00B4WXJJ64 — obbligazionario
              </li>
            </ul>

            <h4 className="mt-5 text-sm text-muted-foreground">Statistiche storiche 2010–2024</h4>
            <dl className="mt-1.5 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
              <div>
                <dt className="text-sm">CAGR storico</dt>
                <dd className="text-xl font-bold">{fmtPct1(cagrValue)}</dd>
              </div>
              <div>
                <dt className="text-sm">Miglior anno</dt>
                <dd className="text-xl font-bold">+{fmtPct1(bestYear)}</dd>
              </div>
              <div>
                <dt className="text-sm">Peggior anno</dt>
                <dd className="text-xl font-bold text-destructive">{fmtPct1(worstYear)}</dd>
              </div>
              <div>
                <dt className="text-sm">Anni positivi</dt>
                <dd className="text-xl font-bold">{positiveYears}/{YEARS.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Grafico rendimenti annuali */}
      <section aria-labelledby="anno-per-anno" className="mt-16">
        <SectionTitle id="anno-per-anno">Rendimenti anno per anno</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Rendimento annuale del portafoglio blended per il profilo selezionato, 2010–2024.
        </p>

        <div className="px-panel mt-5 px-2 py-4 sm:px-4">
          <ResponsiveContainer width="100%" height={260} aria-label="Grafico rendimenti annuali">
            <BarChart data={annualBar} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={NEBBIA} vertical={false} />
              <XAxis dataKey="year" tick={AXIS_TICK} tickLine={false} axisLine={false} interval={wide ? 'preserveEnd' : 4} />
              <YAxis
                tickFormatter={v => `${(v * 100).toFixed(0)}%`}
                domain={[-yMax, yMax]}
                ticks={yTicks}
                tick={AXIS_TICK}
                tickLine={false}
                axisLine={false}
                width={44}
              />
              <ReferenceLine y={0} stroke={INK} strokeWidth={2} />
              <Tooltip content={<RendimentiTooltip />} cursor={{ fill: NEBBIA, fillOpacity: 0.5 }} />
              <Bar dataKey="rendimento" radius={0} maxBarSize={32} isAnimationActive={false}>
                {annualBar.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.rendimento >= 0 ? AZZURRO : ROSSO} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Simulatore scenari */}
      <section aria-labelledby="scenari" className="mt-16">
        <SectionTitle id="scenari">Scenari futuri</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Proiezione del capitale accumulato con un PAC mensile, basata su tre scenari di rendimento
          derivati dalla volatilità storica del profilo selezionato.
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
          <div>
            <label htmlFor="alt-contributo" className="block font-bold mb-1.5">
              Versamento mensile (€)
            </label>
            <Input
              id="alt-contributo"
              value={contributoInput}
              onChange={e => setContributoInput(e.target.value)}
              inputMode="decimal"
              placeholder="200"
            />
          </div>
          <div>
            <label htmlFor="alt-orizzonte" className="block font-bold mb-1.5">
              Orizzonte temporale (anni)
            </label>
            <Input
              id="alt-orizzonte"
              value={orizzonteInput}
              onChange={e => setOrizzonteInput(e.target.value)}
              inputMode="numeric"
              placeholder="30"
              aria-describedby="alt-orizzonte-hint"
            />
            <p id="alt-orizzonte-hint" className="mt-1 text-sm text-muted-foreground">Da 1 a 50 anni</p>
          </div>
        </div>

        <div className="px-panel mt-6 px-2 py-3 sm:px-4 sm:py-4">
          <p className="px-1 pb-1 text-sm text-muted-foreground sm:hidden">Ipotesi di rendimento per scenario</p>
          <ul className="flex flex-col gap-5 pt-2 sm:hidden">
            {scenari.map(sc => (
              <li key={sc.nome} className="px-1 text-sm">
                <p className="flex items-center gap-2 font-bold">
                  <LineSwatch color={sc.color} dashed={sc.dashed} />
                  {sc.nome}
                </p>
                <p className="pl-8 text-muted-foreground">{sc.nota}</p>
                <dl className="mt-2 pl-8 grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
                  <dt className="text-muted-foreground">Rendimento annuo ipotetico</dt>
                  <dd className="text-right">{pct(sc.r)}</dd>
                  <dt className="text-muted-foreground">Capitale dopo {orizzonte} anni</dt>
                  <dd className="text-right text-base font-bold">{fmtEurRound.format(sc.capitale)}</dd>
                  <dt className="text-muted-foreground">Di cui versato</dt>
                  <dd className="text-right text-muted-foreground">{fmtEurRound.format(versatoTotale)}</dd>
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full min-w-[34rem] text-sm border-collapse">
              <caption className="px-3 pb-2 text-left text-muted-foreground">
                Ipotesi di rendimento per scenario
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="px-3 py-2 text-left font-bold">Scenario</th>
                  <th scope="col" className="px-3 py-2 text-right font-bold">Rendimento annuo ipotetico</th>
                  <th scope="col" className="px-3 py-2 text-right font-bold">Capitale dopo {orizzonte} anni</th>
                  <th scope="col" className="px-3 py-2 text-right font-bold">Di cui versato</th>
                </tr>
              </thead>
              <tbody>
                {scenari.map(sc => (
                  <tr key={sc.nome} className="border-t border-border">
                    <th scope="row" className="px-3 py-2.5 text-left font-normal">
                      <span className="flex items-center gap-2 font-bold">
                        <LineSwatch color={sc.color} dashed={sc.dashed} />
                        {sc.nome}
                      </span>
                      <span className="block text-muted-foreground pl-8">{sc.nota}</span>
                    </th>
                    <td className="px-3 py-2.5 text-right">{pct(sc.r)}</td>
                    <td className="px-3 py-2.5 text-right text-base font-bold">{fmtEurRound.format(sc.capitale)}</td>
                    <td className="px-3 py-2.5 text-right text-muted-foreground">{fmtEurRound.format(versatoTotale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <ResponsiveContainer width="100%" height={280} aria-label="Grafico scenari di crescita">
              <LineChart data={scenariData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={NEBBIA} vertical={false} />
                <XAxis dataKey="year" tick={AXIS_TICK} tickLine={false} axisLine={false} interval={wide ? 'preserveEnd' : 4} />
                <YAxis tickFormatter={tickY} tick={AXIS_TICK} tickLine={false} axisLine={false} width={56} />
                <Tooltip content={<ScenariTooltip />} cursor={{ stroke: BORDO }} />
                {scenari.map(sc => (
                  <Line
                    key={sc.nome}
                    type="monotone"
                    dataKey={sc.nome.toLowerCase()}
                    name={sc.nome}
                    stroke={sc.color}
                    strokeWidth={sc.dashed ? 2 : 3}
                    strokeDasharray={sc.dashed ? '4 2' : undefined}
                    dot={false}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground max-w-[75ch]">
          <p>
            <strong className="text-foreground">Fonti dati:</strong> I rendimenti annuali sono
            calcolati sul NAV rettificato (adjusted close) degli ETF quotati su Euronext Amsterdam —
            ticker IWDA.AS (IE00B4L5Y983) e IEAG.AS (IE00B4WXJJ64) — tramite Yahoo Finance.
            I dati coprono il periodo 2010–2024, dall'anno successivo alla quotazione di entrambi
            gli ETF (settembre–novembre 2009).
          </p>
          <p>
            <strong className="text-foreground">Limiti del modello:</strong> Gli scenari futuri assumono
            un rendimento annuale costante e non tengono conto dell'impatto della tassazione del 26%
            sui rendimenti, dei costi di transazione, dello spread denaro-lettera, della fiscalità
            sui dividendi distribuiti e del rischio di sequenza dei rendimenti (sequence of returns risk).
            Il capitale finale reale sarà inferiore a quello mostrato.
          </p>
        </div>
      </section>

      {/* Bonus: BTP */}
      <section aria-labelledby="btp" className="mt-16">
        <SectionTitle id="btp">Bonus: i BTP</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Un'alternativa ancora più semplice, con caratteristiche fondamentalmente diverse rispetto
          agli ETF e al fondo pensione.
        </p>

        <div className="mt-5 flex flex-col gap-4 max-w-[65ch] leading-relaxed">
          <p>
            I <strong>BTP (Buoni del Tesoro Poliennali)</strong> sono titoli di stato emessi dal
            Ministero dell'Economia e delle Finanze. Chi li acquista presta denaro allo Stato
            italiano e riceve in cambio una <strong>cedola fissa semestrale</strong> per tutta la
            durata del titolo, più il rimborso del capitale a scadenza.
          </p>
          <p>
            Funzionano a <strong>interesse semplice</strong>: ogni semestre ricevi la stessa cedola
            calcolata sul capitale nominale iniziale. Quella cedola viene accreditata sul conto
            corrente — non si accumula, non si reinveste automaticamente, non genera rendimento
            su sé stessa.
          </p>
        </div>

        <div className="px-panel mt-6 px-4 py-4 sm:px-6 sm:py-5">
          <h3 className="text-lg font-bold">La differenza con l'interesse composto</h3>
          <p className="mt-1 text-muted-foreground max-w-[65ch]">
            Con l'interesse semplice il capitale base non cresce mai: dopo 20 anni hai guadagnato
            esattamente 20 volte la cedola annuale. Con l'interesse composto ogni rendimento
            si aggiunge al capitale e genera a sua volta ulteriore rendimento — l'effetto
            valanga che fa la differenza sul lungo periodo.
          </p>
          <ul className="mt-4 flex flex-col gap-5 text-sm sm:hidden">
            {[
              { nome: 'BTP', nota: '10.000 € × 4% cedola semplice', valori: ['14.000 €', '18.000 €', '22.000 €'], enfasi: false },
              { nome: 'ETF / fondo pensione', nota: '10.000 € × 4% composto', valori: ['14.802 €', '21.911 €', '32.434 €'], enfasi: true },
            ].map(r => (
              <li key={r.nome}>
                <p className="font-bold">{r.nome}</p>
                <p className="text-muted-foreground">{r.nota}</p>
                <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
                  {r.valori.map((v, i) => (
                    <React.Fragment key={i}>
                      <dt className="text-muted-foreground">Dopo {(i + 1) * 10} anni</dt>
                      <dd className={cn('text-right', r.enfasi && 'font-bold text-primary')}>{v}</dd>
                    </React.Fragment>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <div className="mt-4 hidden sm:block">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  <th scope="col" className="py-2 pr-4 text-left font-bold">Scenario</th>
                  <th scope="col" className="py-2 px-4 text-right font-bold">Dopo 10 anni</th>
                  <th scope="col" className="py-2 px-4 text-right font-bold">Dopo 20 anni</th>
                  <th scope="col" className="py-2 pl-4 text-right font-bold">Dopo 30 anni</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <th scope="row" className="py-2.5 pr-4 text-left font-normal">
                    <span className="block font-bold">BTP</span>
                    <span className="block text-muted-foreground">10.000 € × 4% cedola semplice</span>
                  </th>
                  <td className="py-2.5 px-4 text-right">14.000 €</td>
                  <td className="py-2.5 px-4 text-right">18.000 €</td>
                  <td className="py-2.5 pl-4 text-right">22.000 €</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="py-2.5 pr-4 text-left font-normal">
                    <span className="block font-bold">ETF / fondo pensione</span>
                    <span className="block text-muted-foreground">10.000 € × 4% composto</span>
                  </th>
                  <td className="py-2.5 px-4 text-right font-bold text-primary">14.802 €</td>
                  <td className="py-2.5 px-4 text-right font-bold text-primary">21.911 €</td>
                  <td className="py-2.5 pl-4 text-right font-bold text-primary">32.434 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
            Stesso tasso del 4%, ma dopo 30 anni la differenza è di oltre 10.000 € su un capitale
            iniziale di 10.000 €. Il divario cresce con il tempo e con il tasso di rendimento.
          </p>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 leading-relaxed">
          <div>
            <h3 className="text-lg font-bold mb-3">Quando i BTP hanno senso</h3>
            <PixelList>
              <PixelItem title="Obiettivo a scadenza fissa.">
                Se sai già quando ti servirà il denaro — pensionamento tra 10 anni, acquisto
                casa tra 5 — un BTP con quella scadenza ti garantisce il capitale nominale
                indipendentemente dall'andamento dei mercati.
              </PixelItem>
              <PixelItem title="Rendita periodica.">
                Le cedole semestrali sono ideali per chi vuole un flusso di cassa prevedibile
                — ad esempio per integrare la pensione senza dover vendere asset.
              </PixelItem>
              <PixelItem title="Tassazione agevolata.">
                I redditi da BTP sono tassati al <strong className="text-foreground">12,5%</strong> anziché al 26%
                applicato agli ETF e ai fondi comuni. Un vantaggio fiscale concreto
                rispetto all'investimento azionario.
              </PixelItem>
              <PixelItem title="Rischio di credito sovrano.">
                Il rischio principale è l'insolvenza dello Stato italiano, non la volatilità
                di mercato. Per molti investitori è un profilo di rischio psicologicamente
                più gestibile.
              </PixelItem>
            </PixelList>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-3">I limiti da tenere a mente</h3>
            <PixelList>
              <PixelItem title="Nessun effetto composto automatico.">
                Le cedole vanno reinvestite manualmente per sfruttare la capitalizzazione.
                Se rimangono sul conto corrente perdono potere d'acquisto per effetto dell'inflazione.
              </PixelItem>
              <PixelItem title="Rischio di tasso.">
                Se i tassi di mercato salgono dopo l'acquisto, il prezzo del BTP scende.
                Chi vende prima della scadenza può realizzare una minusvalenza.
              </PixelItem>
              <PixelItem title="Non è uno strumento di accumulo.">
                A differenza di un ETF ad accumulazione o di un fondo pensione, un BTP
                non è progettato per far crescere il capitale nel tempo: è uno strumento
                di prestito con restituzione del nominale a scadenza.
              </PixelItem>
            </PixelList>
          </div>
        </div>

        <p className="mt-8 max-w-[65ch] leading-relaxed">
          In sintesi: i BTP e gli ETF non sono in competizione — rispondono a esigenze diverse.
          I BTP sono adatti a proteggere il capitale e ottenere un flusso cedolare certo su un
          orizzonte definito. Gli ETF sono adatti ad accumulare capitale nel lungo periodo
          sfruttando l'interesse composto. Un portafoglio ben strutturato può includere entrambi,
          ma con ruoli distinti.
        </p>
      </section>

    </div>
  )
}
