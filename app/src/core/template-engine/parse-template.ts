import type { Template, SectionType } from '@/types'

const VALID_SECTION_TYPES: Set<string> = new Set<SectionType>([
  'hero',
  'metrics',
  'feature-cards',
  'image-text',
  'screenshots',
  'tech-specs',
  'cta',
  'footer',
])

export interface ParseResult {
  ok: boolean
  template?: Template
  errors: string[]
}

/**
 * 验证并规范化模板 JSON 结构
 */
export function parseTemplate(json: unknown): ParseResult {
  const errors: string[] = []

  if (!json || typeof json !== 'object' || Array.isArray(json)) {
    return { ok: false, errors: ['模板数据必须是 JSON 对象'] }
  }

  const t = json as Record<string, unknown>

  // id
  if (typeof t.id !== 'string' || !t.id) {
    errors.push('缺少字段: id')
  }

  // name
  if (typeof t.name !== 'string' || !t.name) {
    errors.push('缺少字段: name')
  }

  // theme
  if (!t.theme || typeof t.theme !== 'object') {
    errors.push('缺少字段: theme')
  }

  // sections
  if (!Array.isArray(t.sections)) {
    errors.push('缺少字段: sections (必须为数组)')
  } else {
    for (let i = 0; i < (t.sections as unknown[]).length; i++) {
      const s = (t.sections as unknown[])[i] as Record<string, unknown>
      if (!s.id) errors.push(`sections[${i}]: 缺少 id`)
      if (!s.type || !VALID_SECTION_TYPES.has(String(s.type))) {
        errors.push(`sections[${i}]: 无效的 type "${String(s.type)}"`)
      }
      if (typeof s.order !== 'number') {
        errors.push(`sections[${i}]: 缺少 order`)
      }
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    template: {
      ...(t as unknown as Template),
      createdAt: typeof t.createdAt === 'number' ? t.createdAt : Date.now(),
      updatedAt: typeof t.updatedAt === 'number' ? t.updatedAt : Date.now(),
    },
    errors: [],
  }
}
