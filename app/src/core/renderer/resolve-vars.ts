import type { FieldMapping } from '@/types'

/**
 * 将模板字符串中的 {{field.path}} 替换为数据行中的值
 * 若字段未映射或值为空，使用 defaults 或返回空字符串
 */
export function resolveVars(
  template: string,
  row: Record<string, string>,
  mapping: FieldMapping,
  rowIndex: number,
): string {
  return template.replace(/\{\{([^}]+)\}\}/g, (_match, fieldPath: string) => {
    const trimmed = fieldPath.trim()

    // 查找映射关系
    const m = mapping.mappings.find((m) => m.templateField === trimmed)
    if (m) {
      const value = row[m.dataColumn]
      if (value !== undefined && value !== '') {
        return value
      }
    }

    // 使用默认值
    if (mapping.defaults[trimmed] !== undefined) {
      return mapping.defaults[trimmed]
    }

    // 无映射无默认值 → 保留占位符或空
    return `[${trimmed}]`
  })
}

/**
 * 替换模板中的所有变量引用（浅层替换，用于非模板字段占位符）
 */
export function resolveValue(
  value: unknown,
  row: Record<string, string>,
  mapping: FieldMapping,
  rowIndex: number,
): unknown {
  if (typeof value === 'string') {
    return resolveVars(value, row, mapping, rowIndex)
  }
  if (Array.isArray(value)) {
    return value.map((v) => resolveValue(v, row, mapping, rowIndex))
  }
  if (value !== null && typeof value === 'object') {
    const result: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      result[k] = resolveValue(v, row, mapping, rowIndex)
    }
    return result
  }
  return value
}
