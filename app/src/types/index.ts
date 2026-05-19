// ===== 模板系统 =====

export type SectionType =
  | 'hero'
  | 'metrics'
  | 'feature-cards'
  | 'image-text'
  | 'screenshots'
  | 'tech-specs'
  | 'cta'
  | 'footer'

export interface ThemeConfig {
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  textColor: string
  fontFamily: string
  borderRadius: number
  maxWidth: number
}

export interface SectionConfig {
  id: string
  type: SectionType
  visible: boolean
  props: Record<string, unknown>
  order: number
}

export interface Template {
  id: string
  name: string
  theme: ThemeConfig
  sections: SectionConfig[]
  createdAt: number
  updatedAt: number
}

// ===== 组件定义 =====

export type PropType =
  | 'text'
  | 'textarea'
  | 'url'
  | 'image-url'
  | 'select'
  | 'color'
  | 'number'

export interface PropDefinition {
  key: string
  label: string
  type: PropType
  options?: string[]
  default: unknown
  placeholder?: string
}

export interface ComponentDefinition {
  type: SectionType
  name: string
  icon: string
  props: PropDefinition[]
  defaultVisible: boolean
}

// ===== 数据导入 =====

export interface ParsedData {
  headers: string[]
  rows: Record<string, string>[]
  totalRows: number
  fileName: string
}

// ===== 字段映射 =====

export interface FieldMapping {
  mappings: {
    templateField: string
    dataColumn: string
  }[]
  defaults: Record<string, string>
}

// ===== 导出 =====

export interface ExportConfig {
  namingPattern: string
  viewportMode: 'desktop' | 'mobile'
  maxPages?: number
}

export interface ExportError {
  rowIndex: number
  fields: string[]
  message: string
}

export interface ExportResult {
  success: boolean
  totalPages: number
  errors: ExportError[]
  zipBlob?: Blob
}

// ===== 项目/会话 =====

export interface Project {
  templateId: string
  template: Template
  parsedData: ParsedData | null
  fieldMapping: FieldMapping | null
  exportConfig: ExportConfig
  updatedAt: number
}
