/** Short line sample (24×6) that ties a legend entry or table row to its chart line. */
export function LineSwatch({ color, dashed }: { color: string; dashed?: boolean }) {
  return (
    <svg width="24" height="6" aria-hidden="true" className="shrink-0">
      <line x1="0" y1="3" x2="24" y2="3" stroke={color} strokeWidth={dashed ? 2 : 3} strokeDasharray={dashed ? '4 2' : undefined} />
    </svg>
  )
}
