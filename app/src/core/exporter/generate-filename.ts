/**
 * 文件命名规则引擎
 *
 * 支持的变量：
 *   {index}     — 行号（从 1 开始）
 *   {列名}      — 该行对应列的值
 */
export function generateFilename(
  pattern: string,
  row: Record<string, string>,
  index: number,
): string {
  let name = pattern.replace(/\{index\}/g, String(index + 1))

  name = name.replace(/\{([^}]+)\}/g, (_match, col: string) => {
    const value = row[col.trim()]
    return value || col.trim()
  })

  // 清理文件名中的非法字符
  name = name.replace(/[<>:"/\\|?*]/g, '-')
  // 截断过长文件名
  if (name.length > 200) name = name.slice(0, 200)

  if (!name.endsWith('.html')) name += '.html'
  return name
}
