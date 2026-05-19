import { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '@/ui/components/shared/Header'
import Button from '@/ui/components/shared/Button'
import { useEditorStore } from '@/store/useEditorStore'
import { useExportStore } from '@/store/useExportStore'
import { useToastStore } from '@/ui/components/shared/Toast'
import { batchExport } from '@/core/exporter/batch-export'
import type { FieldMapping } from '@/types'

export default function ExportPreviewPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const editor = useEditorStore()
  const { exporting, progress, setExporting, setProgress, setResults, reset } = useExportStore()
  const toast = useToastStore((s) => s.add)
  const [naming, setNaming] = useState(editor.exportConfig.namingPattern)

  const template = editor.template
  const data = editor.parsedData
  const mapping = editor.fieldMapping

  if (!template || !data || !mapping) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-3">
        <p>请先完成数据导入和字段映射</p>
        <Button variant="secondary" onClick={() => navigate(`/templates/${id}/data`)}>← 返回数据映射</Button>
      </div>
    )
  }

  const handleExport = async () => {
    setExporting(true)
    setProgress(0)
    editor.setExportConfig({ namingPattern: naming })

    try {
      const result = await batchExport({
        template,
        parsedData: data,
        mapping,
        config: { namingPattern: naming, viewportMode: 'desktop' },
        onProgress: (cur, total) => setProgress(Math.round((cur / total) * 100)),
      })
      setResults(result)

      if (result.success && result.zipBlob) {
        // 触发下载
        const url = URL.createObjectURL(result.zipBlob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${template.name}-export.zip`
        a.click()
        URL.revokeObjectURL(url)
        toast(`成功导出 ${result.totalPages} 个页面`, 'success')
      } else {
        toast(`导出失败：${result.errors.length} 个错误`, 'error')
      }
    } catch (e) {
      toast(`导出失败：${e instanceof Error ? e.message : '未知错误'}`, 'error')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="导出预览"
        actions={
          <>
            <Button variant="ghost" size="sm" onClick={() => navigate(`/templates/${id}/data`)}>← 返回映射</Button>
            <Button size="sm" onClick={handleExport} disabled={exporting}>
              {exporting ? `导出中 ${progress}%…` : '📦 全部导出'}
            </Button>
          </>
        }
      />

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 信息汇总 */}
        <section className="bg-white rounded-xl border p-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600">{data.totalRows}</div>
              <div className="text-sm text-gray-500 mt-1">页面总数</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">{data.totalRows}</div>
              <div className="text-sm text-gray-500 mt-1">正常</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-600">0</div>
              <div className="text-sm text-gray-500 mt-1">异常</div>
            </div>
          </div>
        </section>

        {/* 命名规则 */}
        <section className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-3">📝 文件命名规则</h2>
          <div className="flex items-center gap-3">
            <input
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono"
              value={naming}
              onChange={(e) => setNaming(e.target.value)}
              placeholder="page-{index}.html"
            />
            <span className="text-xs text-gray-400">.html</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            可用变量：<code className="bg-gray-100 px-1 rounded">{'{index}'}</code> 行号，<code className="bg-gray-100 px-1 rounded">{'{列名}'}</code> 列值
          </p>
          {data.headers.length > 0 && (
            <p className="text-xs text-gray-400 mt-1">
              可用列名：{data.headers.map((h) => <code key={h} className="bg-gray-100 px-1 rounded mr-1">{`{${h}}`}</code>)}
            </p>
          )}
        </section>

        {/* 预览列表 */}
        <section className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-3">📄 页面预览</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.rows.slice(0, 12).map((row, i) => (
              <div key={i} className="border rounded-lg overflow-hidden bg-gray-50">
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 text-xs">
                  预览 {i + 1}
                </div>
                <div className="p-2 text-xs truncate text-gray-500">
                  {row[data.headers[0]] || `页面 ${i + 1}`}
                </div>
              </div>
            ))}
            {data.totalRows > 12 && (
              <div className="border rounded-lg flex items-center justify-center aspect-[4/3] text-gray-400 text-sm">
                +{data.totalRows - 12} 个
              </div>
            )}
          </div>
        </section>

        {/* 导出进度 */}
        {exporting && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-20">
            <div className="max-w-5xl mx-auto flex items-center gap-4">
              <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm text-gray-500 font-mono w-10 text-right">{progress}%</span>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
