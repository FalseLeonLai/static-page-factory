import type { FieldMapping, ParsedData } from '@/types'

/**
 * 从表头和模板字段列表创建初始映射
 * 尝试自动匹配同名字段
 */
export function createMapping(
  headers: string[],
  templateFields: string[],
): FieldMapping {
  const mappings: FieldMapping['mappings'] = []

  for (const h of headers) {
    // 尝试自动匹配同名字段（取模板字段路径最后一段）
    const matched = templateFields.find(
      (tf) => tf.split('.').pop()?.toLowerCase() === h.toLowerCase(),
    )
    mappings.push({
      templateField: matched || '',
      dataColumn: h,
    })
  }

  return {
    mappings,
    defaults: {},
  }
}

/**
 * 验证映射完整性
 */
export function validateMapping(
  mapping: FieldMapping,
  parsedData: ParsedData,
): { valid: boolean; unmappedFields: string[]; missingDefaults: string[] } {
  const unmappedFields: string[] = []
  const missingDefaults: string[] = []

  for (const m of mapping.mappings) {
    if (!m.templateField) {
      unmappedFields.push(m.dataColumn)
    }
  }

  // 检查映射中的模板字段是否都有默认值或已映射
  const mappedFields = new Set(
    mapping.mappings.filter((m) => m.templateField).map((m) => m.templateField),
  )

  // 所有已知模板字段中未映射的
  for (const m of mapping.mappings) {
    if (!m.templateField && !mapping.defaults[m.dataColumn]) {
      missingDefaults.push(m.dataColumn)
    }
  }

  return {
    valid: unmappedFields.length === 0,
    unmappedFields,
    missingDefaults,
  }
}

/**
 * 对数据行应用默认值
 */
export function applyDefaults(
  row: Record<string, string>,
  defaults: Record<string, string>,
): Record<string, string> {
  const result = { ...row }
  for (const [field, defVal] of Object.entries(defaults)) {
    if (!result[field] || result[field] === '') {
      result[field] = defVal
    }
  }
  return result
}
