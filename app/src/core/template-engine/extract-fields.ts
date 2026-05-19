/**
 * 从模板 JSON 中提取所有 {{field.path}} 占位符
 * 返回去重后的字段路径列表
 */
export function extractFields(template: unknown): string[] {
  const fields = new Set<string>()
  const regex = /\{\{([^}]+)\}\}/g

  function walk(obj: unknown): void {
    if (typeof obj === 'string') {
      let match: RegExpExecArray | null
      while ((match = regex.exec(obj)) !== null) {
        fields.add(match[1].trim())
      }
      // reset regex state (g flag)
      regex.lastIndex = 0
    } else if (Array.isArray(obj)) {
      for (const item of obj) walk(item)
    } else if (obj !== null && typeof obj === 'object') {
      for (const v of Object.values(obj as Record<string, unknown>)) walk(v)
    }
  }

  walk(template)
  return Array.from(fields).sort()
}
