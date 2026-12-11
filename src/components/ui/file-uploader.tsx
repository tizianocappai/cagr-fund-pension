import * as React from 'react'
import { cn } from '@/lib/utils'

interface FileUploaderProps {
  accept?: string
  initialFile?: File | null
  onFileSelect?: (file: File) => void
  onClear?: () => void
  className?: string
}

/** Pixel ✕ on a 5×5 grid, coloured by the surrounding text. */
function PixelCross() {
  return (
    <svg viewBox="0 0 5 5" width="15" height="15" shapeRendering="crispEdges" aria-hidden="true" className="fill-current">
      <rect x="0" y="0" width="1" height="1" /><rect x="4" y="0" width="1" height="1" />
      <rect x="1" y="1" width="1" height="1" /><rect x="3" y="1" width="1" height="1" />
      <rect x="2" y="2" width="1" height="1" />
      <rect x="1" y="3" width="1" height="1" /><rect x="3" y="3" width="1" height="1" />
      <rect x="0" y="4" width="1" height="1" /><rect x="4" y="4" width="1" height="1" />
    </svg>
  )
}

/**
 * Drop zone as a light pixel panel. Dragging a file over it draws a dashed ink
 * outline; once a file is loaded it shows name and size, with a pixel ✕ to remove it.
 */
export function FileUploader({ accept, initialFile, onFileSelect, onClear, className }: FileUploaderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [selectedFile, setSelectedFile] = React.useState<File | null>(initialFile ?? null)

  React.useEffect(() => {
    if (initialFile) setSelectedFile(initialFile)
  }, [initialFile])

  function handleFile(file: File) {
    setSelectedFile(file)
    onFileSelect?.(file)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      inputRef.current?.click()
    }
  }

  function handleClear(e: React.MouseEvent | React.KeyboardEvent) {
    e.stopPropagation()
    if ('key' in e && e.key !== 'Enter' && e.key !== ' ') return
    setSelectedFile(null)
    if (inputRef.current) inputRef.current.value = ''
    onClear?.()
  }

  const labelId = React.useId()

  return (
    <div
      role="button"
      tabIndex={0}
      aria-labelledby={labelId}
      aria-describedby={accept ? `${labelId}-hint` : undefined}
      className={cn(
        'px-panel relative flex flex-col items-center justify-center gap-2 px-6 py-10 text-center cursor-pointer',
        'focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-2',
        dragging && 'outline-2 outline-dashed outline-foreground outline-offset-4',
        className,
      )}
      onClick={() => inputRef.current?.click()}
      onKeyDown={handleKeyDown}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        aria-hidden="true"
        tabIndex={-1}
        className="sr-only"
        onChange={handleChange}
      />

      {selectedFile ? (
        <>
          <p id={labelId} className="text-lg font-bold break-all px-8">{selectedFile.name}</p>
          <p className="text-sm text-muted-foreground tabular-nums">{(selectedFile.size / 1024).toFixed(1)} KB</p>
          <p className="text-sm text-muted-foreground">Premi Invio o clicca per sostituire</p>
          <button
            type="button"
            aria-label="Rimuovi file"
            onClick={handleClear}
            onKeyDown={(e: React.KeyboardEvent) => handleClear(e)}
            className="absolute top-1 right-1 flex size-10 items-center justify-center text-foreground"
          >
            <PixelCross />
          </button>
        </>
      ) : (
        <>
          <p id={labelId} className="text-lg font-bold">Trascina qui il file o clicca per sfogliare</p>
          <p className="text-sm text-muted-foreground">oppure premi Invio per aprire il selettore</p>
          {accept && (
            <p id={`${labelId}-hint`} className="text-sm text-muted-foreground">{accept}</p>
          )}
        </>
      )}
    </div>
  )
}
