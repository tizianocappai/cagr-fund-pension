import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const STORAGE_KEY = 'gennaro_disclaimer_accepted'

export function DisclaimerModal() {
  const [open, setOpen] = React.useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'true'
    } catch {
      return true
    }
  })

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, 'true')
    } catch {}
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="px-panel border-[9px] bg-transparent shadow-none sm:rounded-none sm:max-w-lg print:hidden">
        <DialogHeader>
          <DialogTitle className="font-pixel font-bold text-base sm:text-2xl pr-8">Avviso importante</DialogTitle>
          <DialogDescription className="sr-only">
            Disclaimer sui contenuti del sito
          </DialogDescription>
        </DialogHeader>

        <p className="leading-relaxed">
            Qualsiasi contenuto di questo sito non è da intendersi come una consulenza
            finanziaria o un consiglio d'investimento, pertanto vi invito a fare le
            vostre dovute riflessioni prima di prendere qualsiasi decisione.
        </p>

        <DialogFooter>
          <Button onClick={accept}>
            Ho preso visione
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
