import * as React from 'react'
import { Link } from 'react-router'
import { useMeta } from '@/lib/useMeta'
import { CagrCalculator } from '@/components/CagrCalculator'
import { FileUploader } from '@/components/ui/file-uploader'
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu'
import { SectionTitle } from '@/components/ui/section-title'
import { PixelCursor } from '@/components/ui/pixel-cursor'
import { PageDialog } from '@/components/PageDialog'
import { clearFile, loadFile, saveFile } from '@/lib/fileStorage'
import { parseFonte } from '@/lib/parseFonte'
import { parseAmundi } from '@/lib/parseAmundi'
import type { Transaction } from '@/lib/parseXls'
import type { Flow } from '@/components/ForecastChart'
import { type Provider, columnsByProvider } from '@/lib/providerConfig'
import { cn } from '@/lib/utils'

const providers: { value: Provider; label: string }[] = [
  { value: 'cometa', label: 'Fondo Cometa'           },
  { value: 'fonte',  label: 'Fondo Fonte'             },
  { value: 'amundi', label: 'Amundi SecondaPensione'  },
]

function getParser(provider: Provider): ((rows: string[][]) => Transaction[]) | undefined {
  if (provider === 'fonte')  return parseFonte
  if (provider === 'amundi') return parseAmundi
  return undefined // cometa uses the default parseXls inside CagrCalculator
}

const SEZIONI: DialogMenuItem[] = [
  { href: '#fondo', question: 'Qual è il mio fondo?', hint: 'Fondi supportati' },
  { href: '#file', question: 'Dove carico il file?', hint: 'File e valore attuale' },
  { href: '/cometa-guide', question: 'Come scarico il file?', hint: 'Guida Cometa' },
]

export default function RendimentoFondo() {
  useMeta(
    'Calcola il rendimento del tuo fondo pensione',
    'Carica il file del tuo fondo pensione (Cometa, Fonte, Amundi) e calcola il tasso di crescita medio annuo reale con il metodo XIRR. Vedi commissioni, versamenti e proiezione futura.',
  )
  const [provider,    setProvider]    = React.useState<Provider | null>(null)
  const [file,        setFile]        = React.useState<File | null>(null)
  const [initialFile, setInitialFile] = React.useState<File | null>(null)
  const [ready,       setReady]       = React.useState(false)

  React.useEffect(() => {
    if (!provider) {
      setFile(null)
      setInitialFile(null)
      setReady(false)
      return
    }
    setFile(null)
    setInitialFile(null)
    setReady(false)
    loadFile(provider)
      .then(f => { if (f) { setInitialFile(f); setFile(f) } })
      .catch(() => {})
      .finally(() => setReady(true))
  }, [provider])

  async function handleFileSelect(f: File) {
    if (!provider) return
    setFile(f)
    await saveFile(f, provider).catch(() => {})
  }

  async function handleClear() {
    if (!provider) return
    setFile(null)
    setInitialFile(null)
    await clearFile(provider).catch(() => {})
  }

  // Amundi output is identical to Cometa flow
  const flow: Flow = provider === 'fonte' ? 'fonte' : 'cometa'

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14">

      <div className="print:hidden">
        <PageDialog
          title="Quanto ha reso il mio fondo?"
          lead="Calcola il tasso di crescita medio annuo del tuo fondo pensione complementare."
          aside={
            <>
              <h2 className="font-pixel text-2xl">Cosa vuoi fare?</h2>
              <DialogMenu items={SEZIONI} stacked className="mt-3 pr-0" />
            </>
          }
        >
          <p className="mt-5 text-lg leading-snug">
            Scegli il tuo fondo, carica il file dei movimenti esportato dal portale e scrivi
            quanto vale oggi il tuo portafoglio.
          </p>
          <p className="mt-4 text-window-muted">
            Non trovi il tuo fondo?{' '}
            <a href="mailto:tiziano.cappai1999@gmail.com" className="text-window-foreground">Scrivimi</a>
            {' '}per richiedere il supporto.
          </p>
        </PageDialog>

        {/* Il tuo fondo */}
        <section aria-labelledby="fondo" className="mt-16">
          <SectionTitle id="fondo">Il tuo fondo</SectionTitle>
          <fieldset className="px-window m-0 mt-5 px-2 py-2 sm:px-3 flex flex-col sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-6 max-w-3xl">
            <legend className="sr-only">Seleziona il tuo fondo</legend>
            {providers.map(p => {
              const checked = provider === p.value
              return (
                <label
                  key={p.value}
                  className={cn(
                    'group flex items-baseline gap-3 rounded-sm px-2 py-2.5 cursor-pointer',
                    'has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-gold',
                    checked ? 'text-gold' : 'text-window-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="provider"
                    value={p.value}
                    checked={checked}
                    onChange={() => setProvider(p.value)}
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
                  <span className="font-bold text-lg leading-snug">{p.label}</span>
                </label>
              )
            })}
          </fieldset>
        </section>
      </div>

      {/* Il tuo file — only rendered once the IndexedDB lookup is complete */}
      <section aria-labelledby="file" className="mt-16 print:mt-0">
        <div className="print:hidden"><SectionTitle id="file">Il tuo file</SectionTitle></div>
        {!provider && (
          <p className="mt-3 text-muted-foreground max-w-[65ch] print:hidden">
            Seleziona un fondo per caricare il file.
          </p>
        )}
        {provider && ready && (
          <div key={provider}>
            <div className="print:hidden">
              {provider === 'cometa' && (
                <p className="mt-3 text-muted-foreground max-w-[65ch]">
                  <strong className="text-foreground">Prima volta?</strong> Leggi la{' '}
                  <Link to="/cometa-guide">guida passo passo</Link>{' '}
                  per sapere come esportare il file dal portale Fondo Cometa.
                </p>
              )}

              <FileUploader
                accept=".xls,.xlsx"
                initialFile={initialFile}
                onFileSelect={handleFileSelect}
                onClear={handleClear}
                className={cn('mt-5 max-w-3xl', file && 'py-6')}
              />
            </div>

            {file && (
              <CagrCalculator
                file={file}
                flow={flow}
                parser={getParser(provider)}
                columns={columnsByProvider[provider]}
              />
            )}
          </div>
        )}
      </section>

    </div>
  )
}
