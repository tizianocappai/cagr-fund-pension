import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// `text-display` is a font size from @theme (--text-display); without this,
// tailwind-merge reads it as a colour and drops it next to `text-primary` etc.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ['display'] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
