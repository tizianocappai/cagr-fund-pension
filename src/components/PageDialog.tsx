import type * as React from 'react'

/**
 * Gennaro opens a calculator page: a dark dialog window with his nameplate on
 * the top edge and the page question as title. Below the title, what he says
 * (lead + children) sits on one measure; `aside` (usually his ▶ menu) moves
 * beside it from `lg` up so it stays in the first viewport.
 */
export function PageDialog({
  title,
  lead,
  children,
  aside,
}: {
  title: string
  lead?: React.ReactNode
  children?: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section aria-labelledby="page-title" className="px-window relative px-5 pt-9 pb-6 sm:px-8 sm:pb-8">
      <p className="px-panel absolute -top-5 left-4 sm:left-7 flex items-center gap-2 px-2 py-0.5 font-pixel font-bold text-base">
        <img src="/gennaro-logo.png" alt="" aria-hidden="true" className="size-6 object-contain" />
        Gennaro
      </p>
      <h1 id="page-title" className="font-pixel font-bold text-2xl sm:text-display leading-[1.25] text-balance">
        {title}
      </h1>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
        <div className="max-w-[60ch]">
          {lead && <p className="mt-3 text-window-muted leading-relaxed text-pretty">{lead}</p>}
          {children}
        </div>
        {aside && <div className="mt-8 lg:mt-3">{aside}</div>}
      </div>
    </section>
  )
}
