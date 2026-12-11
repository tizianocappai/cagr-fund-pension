import * as React from 'react'
import { MonteCarlo } from '@/components/MonteCarlo'
import { PageDialog } from '@/components/PageDialog'
import { SectionTitle } from '@/components/ui/section-title'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { PixelCursor } from '@/components/ui/pixel-cursor'
import { cn } from '@/lib/utils'
import { useMeta } from '@/lib/useMeta'
import { AZZURRO, BORDO } from '@/lib/chartPalette'

interface Comparto {
  id: string
  titolo: string
  descrizione: string
  azioni: string
  obbligazioni: string
  /** Lower bound of the equity share, for the allocation bar. */
  azioniPct: number
  rendimentoStorico: string
  orizzonteTemporale: string
  nota: string
  rischioLabel: string
}

const comparti: Comparto[] = [
  {
    id: 'fermo',
    titolo: 'Qui non si muove niente',
    descrizione:
      'Il comparto più conservativo. Quasi tutti i soldi sono in obbligazioni: la crescita è lenta e costante, senza grandi salite o discese. Non diventerai ricchissimo velocemente, ma è difficile anche perdere tanto.',
    azioni: '10%',
    obbligazioni: '90%',
    azioniPct: 10,
    rendimentoStorico: '0,5–1%',
    orizzonteTemporale: 'Breve — fino a 5 anni',
    nota: 'Come tenere i soldi sotto un materasso, ma un po’ più intelligente.',
    rischioLabel: 'Rischio basso',
  },
  {
    id: 'si-muove',
    titolo: 'Eppur si muove',
    descrizione:
      'Una piccola parte dei soldi entra in azioni, il resto resta in obbligazioni. Il valore può salire un po’ di più rispetto al comparto precedente, ma anche scendere leggermente.',
    azioni: '30%',
    obbligazioni: '70%',
    azioniPct: 30,
    rendimentoStorico: '1–2%',
    orizzonteTemporale: 'Medio — 5–10 anni',
    nota: 'Un equilibrio tra ricerca di rendimento e necessità di stabilità.',
    rischioLabel: 'Rischio medio-basso',
  },
  {
    id: 'niente-male',
    titolo: 'Niente male',
    descrizione:
      'Una buona parte dei soldi è investita in azioni. Nel tempo può crescere di più, ma ci saranno anche momenti in cui il valore scende. Serve pazienza.',
    azioni: '60%',
    obbligazioni: '40%',
    azioniPct: 60,
    rendimentoStorico: '2–4%',
    orizzonteTemporale: 'Lungo — 10–20 anni',
    nota: 'Come le montagne russe: ci sono alti e bassi, ma nel lungo periodo si può arrivare più in alto.',
    rischioLabel: 'Rischio medio-alto',
  },
  {
    id: 'pensione',
    titolo: 'Forse andrò in pensione',
    descrizione:
      'Il comparto più aggressivo. La maggior parte dei soldi è in azioni: grandi possibilità di crescita, ma anche forti oscillazioni. Nel lungo periodo può dare i risultati più alti.',
    azioni: '80–90%',
    obbligazioni: '10–20%',
    azioniPct: 80,
    rendimentoStorico: '4–6%',
    orizzonteTemporale: 'Molto lungo — oltre 20 anni',
    nota: 'Come un viaggio avventuroso: può essere faticoso e incerto, ma anche molto gratificante.',
    rischioLabel: 'Rischio alto',
  },
]

const PERDITA = [
  { periodo: '1 anno', perdita: '~28%', rendimento: '~9,5%' },
  { periodo: '5 anni', perdita: '~14%', rendimento: '~8,5%' },
  { periodo: '10 anni', perdita: '~5%', rendimento: '~8%' },
  { periodo: '20 anni', perdita: '<1%', rendimento: '~7,5%' },
  { periodo: '30 anni', perdita: '0%', rendimento: '~7%' },
]

const SEZIONI: DialogMenuItem[] = [
  { href: '#comparti', question: 'Che comparti ci sono?', hint: 'I quattro comparti' },
  { href: '#ricerca', question: 'Il tempo abbassa il rischio?', hint: 'Cosa dice la ricerca' },
  { href: '#simulazione', question: 'Raggiungerò il mio obiettivo?', hint: 'Simulazione Monte Carlo' },
]

// Allocation colours (world palette): equity azzurro, bonds bordo-grigio-azzurro.

// ── Elementi del mondo ────────────────────────────────────────────────────────

/** Square pixel bullet, coloured by the surrounding text. */
function PixelBullet() {
  return <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 bg-current" />
}

// ── Pagina ────────────────────────────────────────────────────────────────────

export default function RischioRendimento() {
  useMeta(
    'Quale comparto scegliere? Rischio e rendimento del fondo pensione',
    'Scopri la differenza tra i comparti azionario e obbligazionario del fondo pensione complementare. Simulazione Monte Carlo per visualizzare scenari di rendimento futuri.',
  )
  const [selectedId, setSelectedId] = React.useState(comparti[0].id)
  const c = comparti.find(x => x.id === selectedId) ?? comparti[0]

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Devo rischiare?"
        lead="Capire il rapporto tra rischio e rendimento per scegliere il comparto giusto."
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi vedere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <div className="mt-5 flex flex-col gap-3 text-lg leading-snug">
          <p>
            Immagina di avere un salvadanaio speciale dove puoi mettere i tuoi soldi per farli
            crescere nel tempo. Non esiste però un solo modo di farlo: ci sono diversi{' '}
            <strong>comparti</strong>, cioè diversi modi di investire.
          </p>
          <p>
            Di solito i comparti disponibili sono quattro. La differenza principale tra loro è come
            vengono divisi i soldi tra due categorie:
          </p>
          <ul className="flex flex-col gap-2">
            <li className="flex gap-3">
              <PixelBullet />
              <span><strong>Azioni</strong> — possono crescere tanto, ma anche scendere</span>
            </li>
            <li className="flex gap-3">
              <PixelBullet />
              <span><strong>Obbligazioni</strong> — crescono più lentamente, ma sono più stabili</span>
            </li>
          </ul>
        </div>

        <p className="mt-5 text-window-muted leading-relaxed">
          I nomi usati qui sotto sono{' '}
          <strong className="text-window-foreground">completamente fittizi</strong> e servono solo
          per spiegare il concetto in modo più diretto.
        </p>
      </PageDialog>

      {/* Comparti */}
      <section aria-labelledby="comparti" className="mt-16">
        <SectionTitle id="comparti">I quattro comparti</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Dal più tranquillo al più avventuroso. Scegline uno per vedere come divide i soldi tra
          azioni e obbligazioni.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-[17rem_1fr]">
          <fieldset className="px-window m-0 px-2 py-2 sm:px-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 content-start">
            <legend className="sr-only">Comparto</legend>
            {comparti.map(x => {
              const checked = selectedId === x.id
              return (
                <label
                  key={x.id}
                  className={cn(
                    'group flex items-baseline gap-3 rounded-sm px-2 py-2.5 cursor-pointer',
                    'has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-gold',
                    checked ? 'text-gold' : 'text-window-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="comparto"
                    value={x.id}
                    checked={checked}
                    onChange={() => setSelectedId(x.id)}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className="flex h-[1lh] items-center text-lg leading-snug">
                    <PixelCursor
                      className={cn(
                        'transition-opacity duration-100',
                        checked ? 'opacity-100' : 'opacity-0 group-hover:opacity-40',
                      )}
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-bold text-lg leading-snug">{x.titolo}</span>
                    <span className="text-sm text-window-muted">{x.rischioLabel}</span>
                  </span>
                </label>
              )
            })}
          </fieldset>

          <div className="px-panel px-4 py-4 sm:px-6 sm:py-5" aria-live="polite">
            <h3 className="text-xl font-bold">{c.titolo}</h3>
            <p className="text-sm text-muted-foreground">{c.rischioLabel}</p>
            <p className="mt-3 max-w-[65ch]">{c.descrizione}</p>

            <h4 className="mt-5 text-sm text-muted-foreground">Esempio teorico di bilanciamento</h4>
            <div className="px-field mt-1.5 flex h-10" aria-hidden="true">
              <div style={{ width: `${c.azioniPct}%`, backgroundColor: AZZURRO }} />
              <div className="flex-1" style={{ backgroundColor: BORDO }} />
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3" style={{ backgroundColor: AZZURRO }} />
                <span className="text-muted-foreground">Azioni</span>
                <strong>{c.azioni}</strong>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3" style={{ backgroundColor: BORDO }} />
                <span className="text-muted-foreground">Obbligazioni</span>
                <strong>{c.obbligazioni}</strong>
              </li>
            </ul>

            <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <div>
                <dt className="text-sm">Rendimento storico ipotetico</dt>
                <dd className="text-xl font-bold">{c.rendimentoStorico} annuo</dd>
              </div>
              <div>
                <dt className="text-sm">Orizzonte temporale indicativo</dt>
                <dd className="text-xl font-bold">{c.orizzonteTemporale}</dd>
              </div>
            </dl>

            <p className="mt-5 text-muted-foreground max-w-[65ch]">{c.nota}</p>
          </div>
        </div>

        <div className="mt-8 max-w-[65ch] flex flex-col gap-3 leading-relaxed">
          <h3 className="text-lg font-bold">Nota importante</h3>
          <p>
            Le percentuali indicate sono <strong>solo teoriche</strong> e servono come riferimento
            per capire il livello di rischio e come viene bilanciato il portafoglio tra azioni e
            obbligazioni. Nella realtà ogni fondo pensione può avere percentuali diverse e variabili
            nel tempo in base alla strategia adottata.
          </p>
          <p>
            Scegliere il comparto giusto dipende da quanto sei disposto a vedere i tuoi soldi salire
            e scendere nel tempo, e da quanto manca al momento in cui vorrai utilizzarli.
          </p>
        </div>
      </section>

      {/* Cosa dice la ricerca */}
      <section aria-labelledby="ricerca" className="mt-16">
        <SectionTitle id="ricerca">Cosa dice la ricerca</SectionTitle>
        <p className="mt-3 text-lg font-bold max-w-[65ch]">Il tempo abbassa il rischio</p>
        <p className="mt-1 text-muted-foreground max-w-[65ch]">
          Uno degli insegnamenti più solidi della finanza storica è che il rischio di perdere
          denaro si riduce drasticamente all'aumentare dell'orizzonte temporale. Non è una
          promessa, ma un dato che si ripete con grande coerenza su oltre un secolo di mercati.
        </p>

        <div className="px-panel mt-5 px-3 py-3 sm:px-4 max-w-2xl">
          <table className="w-full text-sm border-collapse">
            <caption className="px-2 sm:px-3 pb-2 text-left text-muted-foreground">
              Probabilità storica di rendimento negativo — mercato azionario globale (1900–2023)
            </caption>
            <thead>
              <tr>
                <th scope="col" className="px-2 sm:px-3 py-2 text-left font-bold">Orizzonte temporale</th>
                <th scope="col" className="px-2 sm:px-3 py-2 text-right font-bold">Probabilità di perdita</th>
                <th scope="col" className="px-2 sm:px-3 py-2 text-right font-bold">Rendimento medio annuo</th>
              </tr>
            </thead>
            <tbody>
              {PERDITA.map(r => (
                <tr key={r.periodo} className="border-t border-border">
                  <th scope="row" className="px-2 sm:px-3 py-2.5 text-left font-bold">{r.periodo}</th>
                  <td className="px-2 sm:px-3 py-2.5 text-right">{r.perdita}</td>
                  <td className="px-2 sm:px-3 py-2.5 text-right">{r.rendimento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground max-w-[65ch]">
          Dati basati su MSCI World e S&P 500, rendimenti nominali in dollari. Fonte: Dimson, Marsh &amp; Staunton,{' '}
          <em>Triumph of the Optimists</em> (2002) aggiornato al 2023 tramite{' '}
          <a href="https://www.credit-suisse.com/about-us/en/reports-research/csri.html" target="_blank" rel="noopener noreferrer">
            Credit Suisse Global Investment Returns Yearbook
          </a>.
        </p>

        <ul className="mt-8 flex flex-col gap-6 max-w-[65ch] leading-relaxed">
          <li className="flex gap-3">
            <PixelBullet />
            <div>
              <h3 className="font-bold">Il principio della "regressione alla media"</h3>
              <p className="mt-1 text-muted-foreground">
                Nel breve periodo i mercati oscillano in modo imprevedibile. Nel lungo periodo tendono
                a tornare verso la loro media storica di crescita. Jeremy Siegel, nel suo studio
                pluridecennale sui mercati azionari USA dal 1802 al 2012, ha mostrato che nessun
                periodo di 20 anni consecutivi ha mai chiuso in negativo in termini reali.
                Fonte:{' '}
                <a href="https://www.amazon.com/dp/0071800514" target="_blank" rel="noopener noreferrer">
                  Siegel, <em>Stocks for the Long Run</em>, 5ª ed. (2014)
                </a>.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <PixelBullet />
            <div>
              <h3 className="font-bold">I fondi pensione italiani nel lungo periodo</h3>
              <p className="mt-1 text-muted-foreground">
                Secondo il rapporto COVIP 2023, i comparti azionari dei fondi pensione negoziali
                italiani hanno registrato un rendimento medio netto annualizzato del{' '}
                <strong className="text-foreground">+4,7%</strong> su un orizzonte di 10 anni
                (2013–2023), contro il +2,1% dei comparti obbligazionari puri. Il TFR lasciato
                in azienda nello stesso periodo si è rivalutato in media dell'1,7% annuo.
                Fonte:{' '}
                <a href="https://www.covip.it/pubblicazioni-e-statistiche/relazione-annuale" target="_blank" rel="noopener noreferrer">
                  COVIP, Relazione annuale 2023
                </a>.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <PixelBullet />
            <div>
              <h3 className="font-bold">La regola pratica del "glide path"</h3>
              <p className="mt-1 text-muted-foreground">
                Molti fondi pensione adottano una strategia di <em>lifecycle</em>: si inizia con
                un comparto azionario quando si è giovani e si ha davanti decenni di accumulo, per
                poi spostarsi progressivamente verso comparti più conservativi man mano che ci si
                avvicina alla pensione. Questa logica è supportata da ricerche Vanguard che mostrano
                come la riduzione graduale del rischio nei 10 anni pre-pensione minimizzi l'impatto
                di un eventuale crollo di mercato sul capitale accumulato.
                Fonte:{' '}
                <a href="https://institutional.vanguard.com/content/dam/inst/vanguard-has/insights-pdfs/glide-path-research.pdf" target="_blank" rel="noopener noreferrer">
                  Vanguard, <em>Vanguard's approach to target-date funds</em> (2023)
                </a>.
              </p>
            </div>
          </li>
        </ul>

        <p className="mt-8 text-sm text-muted-foreground max-w-[65ch] leading-relaxed">
          <strong className="text-foreground">I dati storici non garantiscono rendimenti futuri.</strong>{' '}
          Le performance passate dei mercati finanziari non sono indicative di quelle future. Questo
          contenuto ha scopo puramente educativo e non costituisce consulenza finanziaria.
        </p>
      </section>

      {/* Monte Carlo */}
      <section aria-labelledby="simulazione" className="mt-16">
        <SectionTitle id="simulazione">Simulazione Monte Carlo</SectionTitle>
        <p className="mt-3 text-muted-foreground max-w-[65ch]">
          Inserisci i tuoi dati per simulare migliaia di possibili traiettorie di crescita del tuo fondo
          pensione e scoprire la probabilità di raggiungere il tuo obiettivo di capitale.
        </p>
        <div className="mt-6">
          <MonteCarlo />
        </div>
      </section>

    </div>
  )
}
