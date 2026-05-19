import { get, set, del, keys } from 'idb-keyval'
import type { Template } from '@/types'

// ── localStorage ──（小数据：偏好设置、当前会话指针）
const LS_PREFIX = 'spf_'

export function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function lsSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.warn('localStorage write failed:', e)
  }
}

export function lsRemove(key: string): void {
  localStorage.removeItem(LS_PREFIX + key)
}

// ── IndexedDB ──（大数据：模板列表、项目数据）

// 模板 CRUD
const TPL_PREFIX = 'tpl_'

export async function idbGetTemplates(): Promise<Template[]> {
  const allKeys = (await keys()).filter((k) =>
    String(k).startsWith(TPL_PREFIX)
  )
  const templates: Template[] = []
  for (const k of allKeys) {
    const t = await get<Template>(k)
    if (t) templates.push(t)
  }
  return templates.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function idbGetTemplate(id: string): Promise<Template | null> {
  return (await get<Template>(TPL_PREFIX + id)) ?? null
}

export async function idbSaveTemplate(template: Template): Promise<void> {
  await set(TPL_PREFIX + template.id, template)
}

export async function idbDeleteTemplate(id: string): Promise<void> {
  await del(TPL_PREFIX + id)
}

// 项目会话
const PROJ_KEY = 'spf_current_project'

export async function idbSaveProject(data: unknown): Promise<void> {
  await set(PROJ_KEY, data)
}

export async function idbGetProject<T>(): Promise<T | null> {
  return (await get<T>(PROJ_KEY)) ?? null
}

export async function idbClearProject(): Promise<void> {
  await del(PROJ_KEY)
}
