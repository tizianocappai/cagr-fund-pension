import * as React from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'gennaro_cookie_consent'

interface Props {
  onConsent: (accepted: boolean) => void
}

export function CookieBanner({ onConsent }: Props) {
  const [visible, setVisible] = React.useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === null } catch { return true }
  })

  function respond(choice: 'accepted' | 'rejected') {
    try { localStorage.setItem(STORAGE_KEY, choice) } catch {}
    setVisible(false)
    onConsent(choice === 'accepted')
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 print:hidden">
      <div className="px-window mx-auto max-w-5xl px-4 py-3 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-sm flex-1 leading-relaxed">
          Questo sito utilizza <strong>Vercel Analytics</strong> (statistiche aggregate anonime sulle visite) e un widget
          esterno <strong>Buy Me a Coffee</strong>. Nessun dato finanziario viene trasmesso.
          {' '}<Link to="/privacy" className="whitespace-nowrap text-window-foreground">Privacy Policy</Link>
        </p>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" className="text-foreground" onClick={() => respond('rejected')}>Rifiuta</Button>
          <Button size="sm" onClick={() => respond('accepted')}>Accetta</Button>
        </div>
      </div>
      </div>
    </div>
  )
}
