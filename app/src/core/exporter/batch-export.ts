import type { Template, ParsedData, FieldMapping, ExportConfig, ExportResult, ExportError } from '@/types'
import { renderPage } from '@/core/renderer/render-page'
import { generateFilename } from './generate-filename'
import { packageZip } from './package-zip'

export interface BatchExportOptions {
  template: Template
  parsedData: ParsedData
  mapping: FieldMapping
  config: ExportConfig
  onProgress?: (current: number, total: number) => void
  signal?: AbortSignal
}

export async function batchExport(options: BatchExportOptions): Promise<ExportResult> {
  const { template, parsedData, mapping, config, onProgress, signal } = options

  const errors: ExportError[] = []
  const files: { name: string; content: string }[] = []

  const max = config.maxPages ?? parsedData.rows.length
  const rows = parsedData.rows.slice(0, max)

  for (let i = 0; i < rows.length; i++) {
    if (signal?.aborted) {
      return { success: false, totalPages: 0, errors: [] }
    }

    try {
      const html = renderPage(template, rows[i], mapping, i)
      const name = generateFilename(config.namingPattern, rows[i], i)
      files.push({ name, content: html })
    } catch (e) {
      errors.push({
        rowIndex: i,
        fields: [],
        message: e instanceof Error ? e.message : '渲染失败',
      })
    }

    onProgress?.(i + 1, rows.length)
  }

  if (files.length === 0) {
    return { success: false, totalPages: 0, errors }
  }

  const zipBlob = await packageZip(files)

  return {
    success: true,
    totalPages: files.length,
    errors,
    zipBlob,
  }
}
