import type * as React from 'react'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { SectionTitle } from '@/components/ui/section-title'
import { PageDialog } from '@/components/PageDialog'

/** Square pixel bullet, coloured by the surrounding text. */
function PixelBullet() {
  return <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 bg-current" />
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3"><PixelBullet /><span>{item}</span></li>
      ))}
    </ul>
  )
}

const SEZIONI: DialogMenuItem[] = [
  { href: '#dati', question: 'Cosa raccoglie il sito?', hint: 'Dati trattati e finalità' },
  { href: '#diritti', question: 'Che diritti ho?', hint: 'I tuoi diritti (GDPR)' },
  { href: '#contatti', question: 'A chi scrivo?', hint: 'Contatti' },
]

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <PageDialog
        title="Che fine fanno i miei dati?"
        lead="Privacy Policy — Ultimo aggiornamento: marzo 2026"
        aside={
          <>
            <h2 className="font-pixel text-2xl">Cosa vuoi sapere?</h2>
            <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
          </>
        }
      >
        <p className="mt-5 text-lg leading-snug">
          Questo sito non raccoglie né trasmette dati finanziari personali. Tutti i calcoli avvengono
          interamente nel tuo browser. I file che carichi non vengono mai inviati a server esterni.
        </p>
      </PageDialog>

      <div className="max-w-[65ch] leading-relaxed">

        <section aria-labelledby="titolare" className="mt-16">
          <SectionTitle id="titolare">Titolare del trattamento</SectionTitle>
          <p className="mt-3">
            Cappai Tiziano — <a href="mailto:tiziano.cappai1999@gmail.com">tiziano.cappai1999@gmail.com</a>
          </p>
        </section>

        <section aria-labelledby="dati" className="mt-16">
          <SectionTitle id="dati">Dati trattati e finalità</SectionTitle>

          <h3 className="mt-6 text-xl font-bold">1. Dati di navigazione — Vercel Analytics</h3>
          <p className="mt-2">
            Con il tuo consenso, questo sito utilizza <strong>Vercel Analytics</strong> per
            raccogliere statistiche aggregate e anonime sulle visite: pagine visitate, paese di provenienza,
            tipo di dispositivo e browser. Nessun dato personale identificabile viene raccolto.
            Il servizio è fornito da Vercel Inc. — consulta la loro{' '}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Base giuridica: consenso (Art. 6(1)(a) GDPR).</p>

          <h3 className="mt-8 text-xl font-bold">2. Widget Buy Me a Coffee</h3>
          <p className="mt-2">
            Con il tuo consenso, viene caricato il widget di <strong>Buy Me a Coffee</strong>,
            un servizio di supporto volontario esterno. Il widget può impostare cookie propri.
            Consulta la loro{' '}
            <a href="https://www.buymeacoffee.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Base giuridica: consenso (Art. 6(1)(a) GDPR).</p>

          <h3 className="mt-8 text-xl font-bold">3. Dati salvati localmente (localStorage)</h3>
          <p className="mt-2">
            Il sito salva nel tuo browser le seguenti preferenze, che non vengono mai trasmesse a server:
          </p>
          <Bullets
            items={[
              <><strong className="break-all">gennaro_disclaimer_accepted</strong> — conferma lettura avviso legale</>,
              <><strong className="break-all">gennaro_cookie_consent</strong> — preferenza cookie</>,
              <>File Excel caricati (IndexedDB) — solo per evitare di ricaricarli ad ogni visita</>,
            ]}
          />
          <p className="mt-3 text-sm text-muted-foreground">Base giuridica: interesse legittimo / funzionamento del servizio.</p>
        </section>

        <section aria-labelledby="diritti" className="mt-16">
          <SectionTitle id="diritti">I tuoi diritti (GDPR)</SectionTitle>
          <p className="mt-3">In qualità di utente hai diritto di:</p>
          <Bullets
            items={[
              'Accedere ai dati che ti riguardano',
              'Richiedere la rettifica o cancellazione',
              'Opporti al trattamento o richiederne la limitazione',
              'Revocare il consenso in qualsiasi momento (cancella i dati del browser per questo sito)',
              <>Proporre reclamo al Garante per la Protezione dei Dati Personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>)</>,
            ]}
          />
        </section>

        <section aria-labelledby="contatti" className="mt-16">
          <SectionTitle id="contatti">Contatti</SectionTitle>
          <p className="mt-3">
            Per qualsiasi richiesta relativa alla privacy:{' '}
            <a href="mailto:tiziano.cappai1999@gmail.com">tiziano.cappai1999@gmail.com</a>
          </p>
        </section>

      </div>
    </div>
  )
}
