import { create } from 'zustand'
import type { ExportResult, ExportError } from '@/types'

interface ExportStore {
  results: ExportResult | null
  exporting: boolean
  progress: number
  errors: ExportError[]

  setExporting: (v: boolean) => void
  setProgress: (v: number) => void
  setResults: (r: ExportResult | null) => void
  setErrors: (e: ExportError[]) => void
  reset: () => void
}

export const useExportStore = create<ExportStore>((set) => ({
  results: null,
  exporting: false,
  progress: 0,
  errors: [],

  setExporting: (v) => set({ exporting: v }),
  setProgress: (v) => set({ progress: v }),
  setResults: (r) => set({ results: r, exporting: false }),
  setErrors: (e) => set({ errors: e }),
  reset: () =>
    set({ results: null, exporting: false, progress: 0, errors: [] }),
}))
