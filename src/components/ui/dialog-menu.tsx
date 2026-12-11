import * as React from 'react'
import { Link } from 'react-router'
import { PixelCursor } from '@/components/ui/pixel-cursor'
import { cn } from '@/lib/utils'

export interface DialogMenuItem {
  /** A route ("/anni-persi") or an in-page anchor ("#scenari"). */
  href: string
  question: string
  hint?: string
}

/**
 * Gennaro's answers: a menu inside a dark window. The ▶ cursor follows pointer
 * and focus; arrow keys move it, Enter opens. The first answer starts active.
 */
export function DialogMenu({
  items,
  className,
  stacked = false,
}: {
  items: DialogMenuItem[]
  className?: string
  /** Keep each hint under its question at every width (narrow columns). */
  stacked?: boolean
}) {
  const [active, setActive] = React.useState(0)
  const refs = React.useRef<(HTMLAnchorElement | null)[]>([])

  function handleKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    refs.current[next]?.focus()
  }

  return (
    <ul className={cn('-mx-2 pr-10 sm:pr-0 sm:-mx-3', className)}>
      {items.map((item, i) => {
        const isActive = active === i
        const props = {
          ref: (el: HTMLAnchorElement | null) => { refs.current[i] = el },
          onMouseEnter: () => setActive(i),
          onFocus: () => setActive(i),
          onKeyDown: (e: React.KeyboardEvent) => handleKeyDown(e, i),
          className: cn(
            'flex items-start gap-3 rounded-sm px-2 sm:px-3 py-2.5 no-underline',
            'focus-visible:outline-gold',
            isActive ? 'text-gold' : 'text-window-foreground',
          ),
        }
        const content = (
          <>
            {/* Box one question line tall, so ▶ sits on the first line when the question wraps. */}
            <span aria-hidden="true" className="flex h-[1lh] items-center text-lg sm:text-xl leading-snug">
              <PixelCursor
                className={cn('transition-opacity duration-100', isActive ? 'opacity-100' : 'opacity-0')}
              />
            </span>
            <span
              className={cn(
                'flex flex-col gap-0.5 w-full',
                !stacked && 'sm:flex-row sm:items-baseline sm:justify-between sm:gap-6',
              )}
            >
              <span className="font-bold text-lg sm:text-xl leading-snug">{item.question}</span>
              {item.hint && <span className="text-sm text-window-muted shrink-0">{item.hint}</span>}
            </span>
          </>
        )
        return (
          <li key={item.href}>
            {item.href.startsWith('#') ? (
              <a href={item.href} {...props}>{content}</a>
            ) : (
              <Link to={item.href} {...props}>{content}</Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
