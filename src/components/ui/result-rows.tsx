import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ResultRow {
  label: React.ReactNode
  value: React.ReactNode
  /** loss: red value (deductions, losses). result: the closing row, 16px bold label / 20px bold value. */
  tone?: 'loss' | 'result'
}

/** Label/value rows separated by a 1px rule, never above the first. */
export function ResultRows({ rows }: { rows: ResultRow[] }) {
  return (
    <dl className="grid grid-cols-[1fr_auto] text-sm">
      {rows.map((r, i) => {
        const rule = i > 0 && 'border-t border-border'
        const result = r.tone === 'result'
        return (
          <React.Fragment key={i}>
            <dt className={cn('py-2.5 pr-4', rule, result ? 'font-bold text-foreground text-base' : 'text-muted-foreground')}>{r.label}</dt>
            <dd className={cn('py-2.5 text-right', rule, result && 'font-bold text-xl', r.tone === 'loss' && 'text-destructive')}>{r.value}</dd>
          </React.Fragment>
        )
      })}
    </dl>
  )
}
