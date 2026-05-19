import { create } from 'zustand'
import type { Template } from '@/types'
import { idbGetTemplates, idbGetTemplate, idbSaveTemplate, idbDeleteTemplate } from '@/utils/storage'
import { nanoid } from 'nanoid'

interface TemplateStore {
  templates: Template[]
  loading: boolean

  load: () => Promise<void>
  create: (name: string, base?: Template) => Promise<Template>
  update: (template: Template) => Promise<void>
  remove: (id: string) => Promise<void>
  duplicate: (id: string) => Promise<Template | null>
}

export const useTemplateStore = create<TemplateStore>((set, get) => ({
  templates: [],
  loading: false,

  load: async () => {
    set({ loading: true })
    const templates = await idbGetTemplates()
    set({ templates, loading: false })
  },

  create: async (name: string, base?: Template) => {
    const now = Date.now()
    const template: Template = base
      ? { ...base, id: nanoid(), name, createdAt: now, updatedAt: now }
      : {
          id: nanoid(),
          name,
          theme: {
            primaryColor: '#4F46E5',
            secondaryColor: '#818CF8',
            backgroundColor: '#FFFFFF',
            textColor: '#1F2937',
            fontFamily: 'system-ui, sans-serif',
            borderRadius: 8,
            maxWidth: 1200,
          },
          sections: [],
          createdAt: now,
          updatedAt: now,
        }
    await idbSaveTemplate(template)
    set((s) => ({ templates: [template, ...s.templates] }))
    return template
  },

  update: async (template: Template) => {
    const updated = { ...template, updatedAt: Date.now() }
    await idbSaveTemplate(updated)
    set((s) => ({
      templates: s.templates.map((t) => (t.id === updated.id ? updated : t)),
    }))
  },

  remove: async (id: string) => {
    await idbDeleteTemplate(id)
    set((s) => ({ templates: s.templates.filter((t) => t.id !== id) }))
  },

  duplicate: async (id: string) => {
    const t = get().templates.find((t) => t.id === id)
    if (!t) return null
    const now = Date.now()
    const copy: Template = {
      ...structuredClone(t),
      id: nanoid(),
      name: `${t.name} (副本)`,
      createdAt: now,
      updatedAt: now,
    }
    await idbSaveTemplate(copy)
    set((s) => ({ templates: [copy, ...s.templates] }))
    return copy
  },
}))
