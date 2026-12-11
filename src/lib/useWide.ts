import * as React from 'react'

/** True from 640px up; false where matchMedia is missing (tests, SSR). */
export function useWide(): boolean {
  const query = '(min-width: 640px)'
  const [wide, setWide] = React.useState(
    () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia(query)
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}
