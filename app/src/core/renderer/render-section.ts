import type { SectionConfig, FieldMapping } from '@/types'

/**
 * 单个组件的 HTML 模板函数签名
 */
export type SectionRenderer = (
  section: SectionConfig,
  row: Record<string, string>,
  mapping: FieldMapping,
  rowIndex: number,
) => string
