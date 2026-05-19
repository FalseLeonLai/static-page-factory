import { create } from 'zustand'
import type { Template, ParsedData, FieldMapping, ExportConfig } from '@/types'
import { idbGetProject, idbSaveProject, idbClearProject } from '@/utils/storage'

interface EditorStore {
  template: Template | null
  parsedData: ParsedData | null
  fieldMapping: FieldMapping | null
  exportConfig: ExportConfig
  dirty: boolean
  selectedSectionId: string | null

  setTemplate: (t: Template) => void
  updateSection: (id: string, patch: Partial<Template['sections'][number]>) => void
  updateTheme: (patch: Partial<Template['theme']>) => void
  setParsedData: (d: ParsedData | null) => void
  setFieldMapping: (m: FieldMapping | null) => void
  setExportConfig: (c: Partial<ExportConfig>) => void
  selectSection: (id: string | null) => void
  saveProject: () => Promise<void>
  loadProject: (templateId: string) => Promise<Template | null>
  clearProject: () => Promise<void>
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  template: null,
  parsedData: null,
  fieldMapping: null,
  exportConfig: { namingPattern: 'page-{index}.html', viewportMode: 'desktop' },
  dirty: false,
  selectedSectionId: null,

  setTemplate: (t) => set({ template: t, dirty: true }),

  updateSection: (id, patch) => {
    const t = get().template
    if (!t) return
    set({
      template: {
        ...t,
        sections: t.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      },
      dirty: true,
    })
  },

  updateTheme: (patch) => {
    const t = get().template
    if (!t) return
    set({
      template: { ...t, theme: { ...t.theme, ...patch } },
      dirty: true,
    })
  },

  setParsedData: (d) => set({ parsedData: d, dirty: true }),
  setFieldMapping: (m) => set({ fieldMapping: m, dirty: true }),

  setExportConfig: (c) =>
    set((s) => ({ exportConfig: { ...s.exportConfig, ...c } })),

  selectSection: (id) => set({ selectedSectionId: id }),

  saveProject: async () => {
    const { template, parsedData, fieldMapping, exportConfig } = get()
    if (!template) return
    await idbSaveProject({ template, parsedData, fieldMapping, exportConfig })
    set({ dirty: false })
  },

  loadProject: async (templateId) => {
    const cached = await idbGetProject<{
      template: Template
      parsedData: ParsedData | null
      fieldMapping: FieldMapping | null
      exportConfig: ExportConfig
    }>()
    if (cached && cached.template.id === templateId) {
      set({
        template: cached.template,
        parsedData: cached.parsedData,
        fieldMapping: cached.fieldMapping,
        exportConfig: cached.exportConfig,
        dirty: false,
      })
      return cached.template
    }
    return null
  },

  clearProject: async () => {
    await idbClearProject()
    set({
      template: null,
      parsedData: null,
      fieldMapping: null,
      exportConfig: { namingPattern: 'page-{index}.html', viewportMode: 'desktop' },
      dirty: false,
      selectedSectionId: null,
    })
  },
}))
