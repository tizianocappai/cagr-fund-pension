import type * as React from 'react'

/** Section title on the sky: pixel font, 24px, anchor target for Gennaro's ▶ menu. */
export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-pixel font-bold text-2xl leading-tight scroll-mt-6">
      {children}
    </h2>
  )
}
