import * as XLSX from 'xlsx'
import type { ParsedData } from '@/types'

/**
 * 解析 Excel/CSV 文件，返回结构化数据
 */
export async function parseSpreadsheet(file: File): Promise<ParsedData> {
  const buffer = await file.arrayBuffer()

  // 自动检测编码（用于 CSV）
  let workbook: XLSX.WorkBook
  try {
    workbook = XLSX.read(buffer, { type: 'array' })
  } catch {
    // CSV 编码回退
    workbook = XLSX.read(buffer, { type: 'array', codepage: 936 }) // GBK
  }

  const sheetName = workbook.SheetNames[0]
  if (!sheetName) {
    throw new Error('文件中没有找到工作表')
  }

  const sheet = workbook.Sheets[sheetName]
  const json = XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {
    defval: '',
    blankrows: false,
  })

  if (json.length === 0) {
    throw new Error('表格中没有数据行')
  }

  const headers = Object.keys(json[0])
  const rows = json.map((row) => {
    const record: Record<string, string> = {}
    for (const h of headers) {
      record[h] = String(row[h] ?? '')
    }
    return record
  })

  return {
    headers,
    rows,
    totalRows: rows.length,
    fileName: file.name,
  }
}
