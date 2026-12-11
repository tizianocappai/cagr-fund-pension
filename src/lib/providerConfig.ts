import { AZZURRO, INK, BORDO, ARDESIA } from '@/lib/chartPalette'

export type Provider = 'cometa' | 'fonte' | 'amundi'

export interface ContributionColumn {
  key: 'aderente' | 'azienda' | 'tfr' | 'altro'
  label: string
  chartFill: string
}

const BASE_COLUMNS: ContributionColumn[] = [
  { key: 'aderente', label: 'Aderente', chartFill: AZZURRO },
  { key: 'azienda',  label: 'Azienda',  chartFill: INK },
  { key: 'tfr',      label: 'TFR',      chartFill: BORDO },
]

export const columnsByProvider: Record<Provider, ContributionColumn[]> = {
  cometa: BASE_COLUMNS,
  fonte:  BASE_COLUMNS,
  amundi: [...BASE_COLUMNS, { key: 'altro', label: 'Altro', chartFill: ARDESIA }],
}
