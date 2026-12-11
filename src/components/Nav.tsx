import * as React from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { cn } from '@/lib/utils'
import { PixelCursor } from '@/components/ui/pixel-cursor'

const links = [
  { to: '/',                   label: 'Missione'          },
  { to: '/rendimento-fondo',   label: 'Rendimento'        },
  { to: '/fp-vs-tfr',          label: 'FP vs TFR'         },
  { to: '/anni-persi',         label: 'Anni persi'        },
  { to: '/obiettivo',          label: 'Come dovrei fare?' },
  { to: '/rischio-rendimento', label: 'Devo rischiare?'   },
  { to: '/alternative',        label: 'E Tu Fumi?'        },
]

export function Nav() {
  const [open, setOpen] = React.useState(false)
  const location = useLocation()

  React.useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className="print:hidden border-b-[3px] border-foreground">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 min-w-0 no-underline text-foreground">
          <img src="/gennaro-logo.png" alt="" aria-hidden="true" className="h-10 w-10 shrink-0 object-contain" />
          <span className="min-w-0">
            <span className="block font-pixel font-bold text-2xl leading-none">Gennaro</span>
            <span className="block text-sm text-muted-foreground leading-tight">Il detective del tuo fondo pensione</span>
          </span>
        </Link>

        {/* Hamburger — mobile only */}
        <button
          className="md:hidden shrink-0 p-2 -mr-2 rounded-sm text-foreground"
          aria-label={open ? 'Chiudi menu' : 'Apri menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(v => !v)}
        >
          <svg className="w-6 h-6" viewBox="0 0 8 8" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
            {open ? (
              <>
                <rect x="1" y="1" width="1" height="1" /><rect x="2" y="2" width="1" height="1" />
                <rect x="3" y="3" width="2" height="2" /><rect x="5" y="5" width="1" height="1" />
                <rect x="6" y="6" width="1" height="1" /><rect x="6" y="1" width="1" height="1" />
                <rect x="5" y="2" width="1" height="1" /><rect x="2" y="5" width="1" height="1" />
                <rect x="1" y="6" width="1" height="1" />
              </>
            ) : (
              <>
                <rect x="1" y="1" width="6" height="1" />
                <rect x="1" y="3.5" width="6" height="1" />
                <rect x="1" y="6" width="6" height="1" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Desktop navigation */}
      <nav aria-label="Principale" className="hidden md:block">
        <ul className="mx-auto max-w-5xl px-6 pb-2 flex flex-wrap gap-x-4 gap-y-1">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-1.5 py-1.5 font-bold text-[0.95rem] whitespace-nowrap transition-colors',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <PixelCursor className={cn('h-3 w-auto', isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40')} />
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-nav" aria-label="Principale" className="md:hidden px-4 pb-4">
          <ul className="px-window py-2">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-3 font-bold text-lg',
                      isActive ? 'text-gold' : 'text-window-foreground',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <PixelCursor className={isActive ? 'opacity-100' : 'opacity-0'} />
                      {label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
