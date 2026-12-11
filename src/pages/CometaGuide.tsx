import { Link } from 'react-router'
import { useMeta } from '@/lib/useMeta'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { PageDialog } from '@/components/PageDialog'

/** Portal screenshot in a light pixel panel; the panel is the frame, the image keeps its own pixels. */
function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <span className="px-panel mt-4 block p-1">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
    </span>
  )
}

const steps = [
  {
    title: 'Accedi a Fondo Cometa',
    description: 'Vai sul portale di Fondo Cometa e autenticati con le tue credenziali personali.',
  },
  {
    title: 'Apri l\'elenco completo delle operazioni',
    description: (
      <>
        Dalla <strong>home page</strong> del portale, scorri fino in fondo alla pagina e clicca sul
        pulsante <strong>"Clicca qui per l'elenco completo"</strong>. Verrai reindirizzato alla
        pagina con tutte le operazioni del tuo fondo.
      </>
    ),
    shot: { src: '/cometa-guide-step-2.png', alt: "Screenshot del portale Cometa — pulsante Clicca qui per l'elenco completo", width: 2750, height: 816 },
  },
  {
    title: 'Esporta il dettaglio delle operazioni',
    description: (
      <>
        Nella pagina delle operazioni, clicca su <strong>"Esporta il dettaglio delle operazioni"</strong>{' '}
        contrassegnato dall'icona verde. Il file <strong>.xls</strong> verrà
        scaricato automaticamente sul tuo dispositivo.
      </>
    ),
    shot: { src: '/cometa-guide-step-3.png', alt: 'Screenshot del portale Cometa — pulsante Esporta il dettaglio delle operazioni', width: 2760, height: 992 },
  },
  {
    title: 'Carica il file su questo sito',
    description: (
      <>
        Torna sulla pagina <Link to="/rendimento-fondo">Rendimento</Link> di questo sito, scegli{' '}
        <strong>Fondo Cometa</strong> e trascina il file scaricato
        nell'area di upload, oppure clicca per sfogliare e selezionarlo manualmente.
      </>
    ),
  },
  {
    title: 'Inserisci il valore attuale della posizione',
    description: (
      <>
        Torna sulla <strong>home page di Fondo Cometa</strong>: trovi il{' '}
        <strong>valore attuale della tua posizione individuale</strong> riepilogato in cima alla
        pagina. Inserisci questo importo nel campo apposito sul sito, poi clicca{' '}
        <strong>Calcola Rendimento</strong>.
      </>
    ),
    shot: { src: '/cometa-guide-step-5.png', alt: 'Screenshot del portale Cometa — valore attuale della posizione individuale', width: 2178, height: 1016 },
  },
]

const SEZIONI: DialogMenuItem[] = [
  { href: '#passi', question: 'Come esporto il file?', hint: '5 passi' },
  { href: '/rendimento-fondo', question: 'Ho il file: e adesso?', hint: 'Calcola il rendimento' },
]

export default function CometaGuide() {
  useMeta(
    'Come esportare i dati dal portale Fondo Cometa',
    'Guida passo passo per scaricare il file di rendiconto dal portale di Fondo Cometa e calcolarne il rendimento reale con il metodo XIRR su Gennaro.',
  )
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Come scarico il file da Cometa?"
        lead="Guida all'utilizzo"
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi fare?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <p className="mt-5 text-lg leading-snug">
          Segui questi 5 passi per calcolare il tasso di crescita medio annuo del tuo fondo pensione Cometa.
        </p>
      </PageDialog>

      <ol id="passi" aria-label="Passi della guida" className="mt-16 flex flex-col gap-14 max-w-3xl scroll-mt-6">
        {steps.map((step, i) => (
          <li key={step.title} className="grid items-baseline grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[3rem_minmax(0,1fr)]">
            <span aria-hidden="true" className="font-pixel text-2xl leading-[1.25]">{i + 1}</span>
            <div>
              <h2 className="text-xl font-bold leading-[1.25]">{step.title}</h2>
              <p className="mt-2 leading-relaxed max-w-[65ch]">{step.description}</p>
            </div>
            {/* Full width under 640px so the portal's small print stays legible. */}
            {step.shot && <div className="col-span-2 sm:col-span-1 sm:col-start-2"><Shot {...step.shot} /></div>}
          </li>
        ))}
      </ol>

      <p className="mt-16 max-w-[65ch] text-sm text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Privacy:</strong> il file che carichi
        non viene mai inviato a nessun server. Tutto il calcolo avviene interamente nel tuo
        browser — i tuoi dati rimangono sul tuo dispositivo.
      </p>

    </div>
  )
}
