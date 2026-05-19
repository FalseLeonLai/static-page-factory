import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '@/ui/components/shared/Header'
import Button from '@/ui/components/shared/Button'
import { useEditorStore } from '@/store/useEditorStore'
import { parseSpreadsheet } from '@/parser/spreadsheet-parser'
import { extractFields } from '@/core/template-engine'
import { createMapping } from '@/core/field-mapper'
import type { ParsedData, FieldMapping } from '@/types'

export default function DataMappingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const editor = useEditorStore()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const template = editor.template
  const data = editor.parsedData
  const mapping = editor.fieldMapping

  useEffect(() => {
    if (!template) navigate(`/templates/${id}/edit`)
  }, [template, id, navigate])

  if (!template) return null

  const templateFields = extractFields(template)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const parsed = await parseSpreadsheet(file)
      editor.setParsedData(parsed)
      // 自动创建映射
      const autoMapping = createMapping(parsed.headers, templateFields)
      editor.setFieldMapping(autoMapping)
    } catch (err) {
      setError(err instanceof Error ? err.message : '文件解析失败')
    } finally {
      setUploading(false)
    }
  }

  const updateMapping = (dataColumn: string, templateField: string) => {
    if (!mapping) return
    editor.setFieldMapping({
      ...mapping,
      mappings: mapping.mappings.map((m) =>
        m.dataColumn === dataColumn ? { ...m, templateField } : m
      ),
    })
  }

  const setDefault = (dataColumn: string, value: string) => {
    if (!mapping) return
    // 查找该数据列映射到的模板字段，defaults 以模板字段路径为键
    const mapped = mapping.mappings.find((m) => m.dataColumn === dataColumn)
    const key = mapped?.templateField || dataColumn
    editor.setFieldMapping({
      ...mapping,
      defaults: { ...mapping.defaults, [key]: value },
    })
  }

  // 检查未映射字段
  const unmappedFields = mapping
    ? mapping.mappings.filter((m) => !m.templateField).map((m) => m.dataColumn)
    : []

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="数据导入与字段映射"
        actions={
          <Button size="sm" onClick={() => navigate(`/templates/${id}/export`)} disabled={!data || unmappedFields.length > 0}>
            预览生成结果 →
          </Button>
        }
      />

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 文件上传 */}
        <section className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-3">📁 上传数据</h2>
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <p className="text-gray-400">解析中…</p>
            ) : data ? (
              <div>
                <p className="font-medium">{data.fileName}</p>
                <p className="text-sm text-gray-400 mt-1">{data.totalRows} 行数据</p>
                <button
                  className="text-sm text-primary-600 mt-2 hover:underline"
                  onClick={(e) => {
                    e.stopPropagation()
                    fileInputRef.current?.click()
                  }}
                >
                  更换文件
                </button>
              </div>
            ) : (
              <div>
                <div className="text-3xl mb-2">📂</div>
                <p className="text-gray-500">拖拽文件到这里或点击上传</p>
                <p className="text-xs text-gray-400 mt-1">支持 .xlsx 和 .csv 格式</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.csv"
              onChange={handleFile}
              className="hidden"
            />
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </section>

        {/* 表格预览 */}
        {data && (
          <section className="bg-white rounded-xl border overflow-hidden">
            <div className="p-3 bg-gray-50 border-b text-sm font-medium">表格预览（前 10 行）</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    {data.headers.map((h) => (
                      <th key={h} className="px-3 py-2 text-left font-medium text-gray-600 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.rows.slice(0, 10).map((row, i) => (
                    <tr key={i} className="border-t">
                      {data.headers.map((h) => (
                        <td key={h} className="px-3 py-1.5 text-gray-700 whitespace-nowrap max-w-[200px] truncate">
                          {row[h]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 字段映射 */}
        {data && mapping && (
          <section className="bg-white rounded-xl border p-6">
            <h2 className="font-semibold mb-4">🔗 字段映射</h2>
            {unmappedFields.length > 0 && (
              <p className="text-amber-600 text-sm mb-3">
                ⚠️ {unmappedFields.length} 个字段未映射，将使用默认值或留空
              </p>
            )}
            <div className="space-y-2">
              {mapping.mappings.map((m) => (
                <div key={m.dataColumn} className="flex items-center gap-3">
                  <span className="w-32 text-sm truncate font-mono text-gray-600">{m.dataColumn}</span>
                  <span className="text-gray-400">→</span>
                  <select
                    className={`border rounded-lg px-3 py-1.5 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      !m.templateField ? 'border-amber-300 bg-amber-50' : ''
                    }`}
                    value={m.templateField}
                    onChange={(e) => updateMapping(m.dataColumn, e.target.value)}
                  >
                    <option value="">-- 不映射 --</option>
                    {templateFields.map((tf) => (
                      <option key={tf} value={tf}>{tf}</option>
                    ))}
                  </select>
                  <input
                    className="border rounded-lg px-2 py-1.5 text-sm w-36 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="默认值（可选）"
                    value={(() => {
                      const mapped = mapping.mappings.find((mm) => mm.dataColumn === m.dataColumn)
                      const key = mapped?.templateField || m.dataColumn
                      return mapping.defaults[key] || ''
                    })()}
                    onChange={(e) => setDefault(m.dataColumn, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
