import { cn } from '@/lib/utils'

/** 8-bit selection cursor (right-pointing), drawn on a 5×7 pixel grid. */
export function PixelCursor({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 7"
      width="10"
      height="14"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={cn('shrink-0 fill-current', className)}
    >
      <rect x="0" y="0" width="1" height="7" />
      <rect x="1" y="1" width="1" height="5" />
      <rect x="2" y="2" width="1" height="3" />
      <rect x="3" y="3" width="1" height="1" />
    </svg>
  )
}

