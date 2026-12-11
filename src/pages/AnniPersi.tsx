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
import { fmtEur, fmtEurRound, niceTicks, tickY } from '@/lib/formatters'
import { parseEur, parseRate } from '@/lib/parse'
import { useWide } from '@/lib/useWide'
import { INK, AZZURRO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette'
import { LineSwatch } from '@/components/ui/line-swatch'

// ── Simulation ─────────────────────────────────────────────────────────────────

function simulate(annualContrib: number, r: number, years: number): number {
  let balance = 0
  for (let y = 0; y < years; y++)
    balance = (balance + annualContrib) * (1 + r)
  return balance
}

// ── Colori dei grafici (palette del mondo) ─────────────────────────────────────


const LINEE = [
  { key: 'Se avessi iniziato prima', color: AZZURRO, dashed: false },
  { key: 'Partendo da oggi', color: INK, dashed: true },
] as const

/** Square pixel bullet, coloured by the surrounding text. */
function PixelBullet() {
  return <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 bg-current" />
}

// ── Chart ──────────────────────────────────────────────────────────────────────

interface ChartProps {
  annualContrib: number
  r: number
  anniAlPensionamento: number
  anniPersi: number
}

const GapChart = React.memo(function GapChart({
  annualContrib,
  r,
  anniAlPensionamento,
  anniPersi,
}: ChartProps) {
  const wide = useWide()
  const data = React.useMemo(() => {
    // "Ideale": balance had they started anniPersi years ago, then continues
    let ideale = simulate(annualContrib, r, anniPersi)
    // "Reale": starts at 0 today
    let reale = 0

    const points = [
      {
        anno: 0,
        'Se avessi iniziato prima': Math.round(ideale),
        'Partendo da oggi': Math.round(reale),
      },
    ]

    for (let y = 1; y <= anniAlPensionamento; y++) {
      ideale = (ideale + annualContrib) * (1 + r)
      reale = (reale + annualContrib) * (1 + r)
      points.push({
        anno: y,
        'Se avessi iniziato prima': Math.round(ideale),
        'Partendo da oggi': Math.round(reale),
      })
    }
    return points
  }, [annualContrib, r, anniAlPensionamento, anniPersi])

  const y = niceTicks(data[data.length - 1]['Se avessi iniziato prima'])

  return (
    <div role="img" aria-label="Grafico: crescita del capitale con e senza anticipo">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 20, bottom: 0, left: 0 }}>
          <CartesianGrid stroke={NEBBIA} vertical={false} />
          <XAxis
            dataKey="anno"
            tickFormatter={(v) => (v === 0 ? 'Oggi' : `+${v}`)}
            interval={wide ? 4 : 9}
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
          {LINEE.map((l) => (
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

// ── Page ───────────────────────────────────────────────────────────────────────

const SEZIONI: DialogMenuItem[] = [
  { href: '#dati', question: 'Quali sono i miei numeri?', hint: 'I tuoi dati' },
  { href: '#costo', question: 'Quanto ho perso?', hint: 'Il costo del ritardo' },
  { href: '#crescita', question: 'Come si allarga la distanza?', hint: 'Crescita del capitale' },
]

export default function AnniPersi() {
  useMeta(
    'Quanto ti costano gli anni senza fondo pensione',
    'Calcola il costo reale di ogni anno trascorso senza versare nel fondo pensione complementare: contributi mancati e interessi composti perduti per sempre.',
  )
  const [ralInput, setRalInput] = React.useState('30.000')
  const [quotaAderenteInput, setQuotaAderenteInput] = React.useState('1,2')
  const [quotaAziendaInput, setQuotaAziendaInput] = React.useState('2')
  const [tassoInput, setTassoInput] = React.useState('4')
  const [anniPensioneInput, setAnniPensioneInput] = React.useState('30')
  const [anniPersiInput, setAnniPersiInput] = React.useState('5')

  const ral = parseEur(ralInput) || 0
  const pctAderente = parseRate(quotaAderenteInput)
  const pctAzienda = parseRate(quotaAziendaInput)
  const tfrAnnuo = ral / 13.5
  const aderAnnuo = ral * pctAderente
  const aziAnnuo = ral * pctAzienda
  const annualContrib = tfrAnnuo + aderAnnuo + aziAnnuo
  const r = parseRate(tassoInput)
  const anniAlPensionamento = Math.min(
    Math.max(1, parseInt(anniPensioneInput) || 30),
    50,
  )
  const anniPersi = Math.min(Math.max(1, parseInt(anniPersiInput) || 5), 40)

  const capitaleIdeale = simulate(
    annualContrib,
    r,
    anniAlPensionamento + anniPersi,
  )
  const capitaleReale = simulate(annualContrib, r, anniAlPensionamento)
  const differenza = capitaleIdeale - capitaleReale
  const costoPerAnno = differenza / anniPersi
  const contributiNonVersati = annualContrib * anniPersi
  const interessiPersi = differenza - contributiNonVersati

  const valid = ral > 0

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Quanto mi è costato aspettare?"
        lead="Ogni anno senza fondo pensione ha un costo reale. Scopri quanto ti è costato aspettare."
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi vedere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <p className="mt-5 text-lg leading-snug">
          Il tempo è la risorsa più preziosa negli investimenti.
          Grazie all'interesse composto, ogni anno in cui il tuo
          denaro non lavora non è solo un anno in meno di contributi —
          è un anno in meno di crescita su{' '}
          <strong>tutto il capitale già accumulato</strong>. Il
          ritardo si paga per decenni.
        </p>
      </PageDialog>

      {/* I tuoi dati */}
      <section aria-labelledby="dati" className="mt-16">
        <SectionTitle id="dati">I tuoi dati</SectionTitle>
        <p id="ral-ap-hint" className="mt-3 text-muted-foreground max-w-[65ch]">
          Usa il formato italiano per la RAL: punto come separatore
          migliaia (es. 30.000).
        </p>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 items-end gap-x-4 gap-y-5 max-w-3xl">
          <Field id="ral-ap" label="RAL (€)">
            <Input id="ral-ap" value={ralInput} onChange={(e) => setRalInput(e.target.value)} inputMode="decimal" placeholder="30.000" aria-describedby="ral-ap-hint" />
          </Field>
          <Field id="aderente-ap" label="Quota aderente (% RAL)">
            <Input id="aderente-ap" value={quotaAderenteInput} onChange={(e) => setQuotaAderenteInput(e.target.value)} inputMode="decimal" placeholder="1,2" />
          </Field>
          <Field id="azienda-ap" label="Quota azienda (% RAL)">
            <Input id="azienda-ap" value={quotaAziendaInput} onChange={(e) => setQuotaAziendaInput(e.target.value)} inputMode="decimal" placeholder="2" />
          </Field>
          <Field id="tasso-ap" label="Rendimento annuo atteso (%)">
            <Input id="tasso-ap" value={tassoInput} onChange={(e) => setTassoInput(e.target.value)} inputMode="decimal" placeholder="4" />
          </Field>
          <Field id="anni-pensione" label="Anni al pensionamento">
            <Input id="anni-pensione" type="number" min={1} max={50} value={anniPensioneInput} onChange={(e) => setAnniPensioneInput(e.target.value)} />
          </Field>
          <Field id="anni-persi" label="Anni già passati senza fondo">
            <Input id="anni-persi" type="number" min={1} max={40} value={anniPersiInput} onChange={(e) => setAnniPersiInput(e.target.value)} />
          </Field>
        </div>
        {ral > 0 && (
          <div className="mt-5 text-sm" aria-live="polite">
            <p className="text-muted-foreground">Contributo annuale totale</p>
            <p className="text-xl font-bold">{fmtEurRound.format(Math.round(annualContrib))}</p>
            <p className="mt-1 text-muted-foreground">
              TFR: {fmtEurRound.format(Math.round(tfrAnnuo))} ·
              Aderente:{' '}
              {fmtEurRound.format(Math.round(aderAnnuo))} ·
              Azienda: {fmtEurRound.format(Math.round(aziAnnuo))}
            </p>
          </div>
        )}
      </section>

      {valid && (
        <>
          {/* Il costo del ritardo */}
          <section aria-labelledby="costo" className="mt-16">
            <SectionTitle id="costo">Il costo del ritardo</SectionTitle>

            <div className="px-panel mt-5 px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
              <div>
                <h3 className="text-lg font-bold">Capitale perso per il ritardo</h3>
                <p className="mt-1 text-display leading-tight font-bold text-destructive" aria-live="polite">
                  {fmtEurRound.format(differenza)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  differenza tra i due scenari alla pensione
                </p>
              </div>
              <ResultRows
                rows={[
                  {
                    label: <><span className="block text-foreground font-bold">Se avessi iniziato {anniPersi} anni fa</span>capitale alla pensione — scenario ideale</>,
                    value: <strong className="text-base">{fmtEurRound.format(capitaleIdeale)}</strong>,
                  },
                  {
                    label: <><span className="block text-foreground font-bold">Partendo da oggi</span>capitale alla pensione — scenario reale</>,
                    value: <strong className="text-base">{fmtEurRound.format(capitaleReale)}</strong>,
                  },
                  {
                    label: <><span className="block text-foreground font-bold">Costo medio per ogni anno perso</span>di capitale finale bruciato per ogni anno di attesa</>,
                    value: <strong className="text-base">{fmtEur.format(costoPerAnno)}</strong>,
                    tone: 'loss',
                  },
                ]}
              />
            </div>

            <div className="mt-6 max-w-[65ch] leading-relaxed">
              <p>
                Aspettare {anniPersi}{' '}
                {anniPersi === 1 ? 'anno' : 'anni'} ti costerà{' '}
                <strong>{fmtEurRound.format(differenza)}</strong>{' '}
                di capitale finale. Questo gap si compone di:
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                <li className="flex gap-3">
                  <PixelBullet />
                  <span>
                    <strong>{fmtEurRound.format(contributiNonVersati)}</strong>{' '}
                    <span className="text-muted-foreground">
                      di contributi mai versati ({anniPersi} ×{' '}
                      {fmtEurRound.format(annualContrib)})
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <PixelBullet />
                  <span>
                    <strong>{fmtEurRound.format(interessiPersi)}</strong>{' '}
                    <span className="text-muted-foreground">
                      di interessi composti che quei contributi
                      avrebbero generato fino alla pensione
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Crescita */}
          <section aria-labelledby="crescita" className="mt-16">
            <SectionTitle id="crescita">Crescita del capitale da oggi</SectionTitle>
            <p className="mt-3 text-muted-foreground max-w-[65ch]">
              La linea blu parte già da{' '}
              <strong className="text-foreground">
                {fmtEurRound.format(simulate(annualContrib, r, anniPersi))}
              </strong>{' '}
              — il capitale che avresti accumulato se avessi
              iniziato {anniPersi} anni fa. Quella distanza
              iniziale si allarga ogni anno grazie all'interesse
              composto.
            </p>
            <div className="px-panel mt-5 px-2 py-4 sm:px-4">
              <ul className="px-2 pb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                {LINEE.map((l) => (
                  <li key={l.key} className="flex items-center gap-2">
                    <LineSwatch color={l.color} dashed={l.dashed} />
                    {l.key}
                  </li>
                ))}
              </ul>
              <GapChart
                annualContrib={annualContrib}
                r={r}
                anniAlPensionamento={anniAlPensionamento}
                anniPersi={anniPersi}
              />
            </div>
          </section>
        </>
      )}
    </div>
  )
}
