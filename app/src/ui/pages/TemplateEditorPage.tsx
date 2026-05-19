import { useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '@/ui/components/shared/Header'
import Button from '@/ui/components/shared/Button'
import { useEditorStore } from '@/store/useEditorStore'
import { useTemplateStore } from '@/store/useTemplateStore'
import { renderPage } from '@/core/renderer/render-page'
import { defaultTemplate } from '@/templates/default/template'
import type { Template, FieldMapping } from '@/types'

export default function TemplateEditorPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { templates, update: updateTemplate } = useTemplateStore()
  const editor = useEditorStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // 加载模板
  useEffect(() => {
    if (!id) return
    const load = async () => {
      const cached = await editor.loadProject(id)
      if (cached) return
      const tpl = templates.find((t) => t.id === id) ?? defaultTemplate
      editor.setTemplate(tpl)
    }
    load()
  }, [id])

  const template = editor.template
  if (!template) {
    return <div className="flex items-center justify-center h-64 text-gray-400">加载中…</div>
  }

  const sections = template.sections
  const selected = sections.find((s) => s.id === editor.selectedSectionId)

  // 预览更新（防抖 300ms）
  const updatePreview = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      if (!iframeRef.current || !template) return
      const emptyMapping: FieldMapping = { mappings: [], defaults: {} }
      const html = renderPage(template, {}, emptyMapping, 0)
      const doc = iframeRef.current.contentDocument
      if (doc) {
        doc.open()
        doc.write(html)
        doc.close()
      }
    }, 300)
  }, [template])

  useEffect(() => {
    updatePreview()
  }, [updatePreview])

  // 组件操作
  const toggleVisibility = (sectionId: string) => {
    const sec = sections.find((s) => s.id === sectionId)
    if (!sec) return
    editor.updateSection(sectionId, { visible: !sec.visible })
  }

  const moveSection = (sectionId: string, direction: 'up' | 'down') => {
    const idx = sections.findIndex((s) => s.id === sectionId)
    if (idx === -1) return
    const target = direction === 'up' ? idx - 1 : idx + 1
    if (target < 0 || target >= sections.length) return
    const newSections = [...sections]
    const temp = newSections[idx]!.order
    newSections[idx]!.order = newSections[target]!.order
    newSections[target]!.order = temp
    editor.setTemplate({ ...template, sections: newSections })
  }

  const handleSave = async () => {
    await updateTemplate(template)
    await editor.saveProject()
  }

  const COMPONENT_NAMES: Record<string, string> = {
    hero: 'Hero 首屏',
    metrics: '指标区',
    'feature-cards': '卖点卡片',
    'image-text': '图文区',
    screenshots: '截图区',
    'tech-specs': '技术说明',
    cta: 'CTA 行动号召',
    footer: 'Footer 页脚',
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header
        title={template.name}
        actions={
          <>
            <Button variant="ghost" size="sm" onClick={handleSave}>💾 保存</Button>
            <Button size="sm" onClick={() => navigate(`/templates/${id}/data`)}>📊 导入数据 →</Button>
          </>
        }
      />

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧：组件列表 */}
        <aside className="w-56 bg-white border-r border-gray-200 overflow-y-auto p-3">
          <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">组件列表</h3>
          {sections
            .sort((a, b) => a.order - b.order)
            .map((section) => (
              <div
                key={section.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 transition-colors ${
                  selected?.id === section.id
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'hover:bg-gray-100 text-gray-700 border border-transparent'
                } ${!section.visible ? 'opacity-50' : ''}`}
                onClick={() => editor.selectSection(section.id)}
              >
                <span className="cursor-grab">☰</span>
                <span className="flex-1 truncate">{COMPONENT_NAMES[section.type] || section.type}</span>
                <button
                  className="text-xs text-gray-400 hover:text-gray-600"
                  onClick={(e) => { e.stopPropagation(); toggleVisibility(section.id) }}
                  title={section.visible ? '隐藏' : '显示'}
                >
                  {section.visible ? '👁' : '🚫'}
                </button>
                <button
                  className="text-xs text-gray-400 hover:text-gray-600"
                  onClick={(e) => { e.stopPropagation(); moveSection(section.id, 'up') }}
                  title="上移"
                >
                  ↑
                </button>
                <button
                  className="text-xs text-gray-400 hover:text-gray-600"
                  onClick={(e) => { e.stopPropagation(); moveSection(section.id, 'down') }}
                  title="下移"
                >
                  ↓
                </button>
              </div>
            ))}
        </aside>

        {/* 中间：预览 */}
        <main className="flex-1 flex items-center justify-center bg-gray-200 p-4">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-[1200px] aspect-[4/3]">
            <iframe
              ref={iframeRef}
              className="w-full h-full border-0"
              sandbox="allow-scripts"
              title="页面预览"
            />
          </div>
        </main>

        {/* 右侧：属性面板 */}
        <aside className="w-72 bg-white border-l border-gray-200 overflow-y-auto p-4">
          {selected ? (
            <>
              <h3 className="font-semibold text-sm mb-1">{COMPONENT_NAMES[selected.type]}</h3>
              <p className="text-xs text-gray-400 mb-4">{selected.type}</p>

              {Object.entries(selected.props).map(([key, value]) => (
                <div key={key} className="mb-3">
                  <label className="block text-xs font-medium text-gray-500 mb-1">{key}</label>
                  {typeof value === 'string' && key.includes('image') ? (
                    <div>
                      <input
                        className="w-full border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={value as string}
                        onChange={(e) =>
                          editor.updateSection(selected.id, {
                            props: { ...selected.props, [key]: e.target.value },
                          })
                        }
                        placeholder="输入图片 URL"
                      />
                      {value && (
                        <img src={value as string} className="mt-1 w-full h-20 object-cover rounded" alt="" />
                      )}
                    </div>
                  ) : typeof value === 'string' ? (
                    <input
                      className="w-full border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      value={value as string}
                      onChange={(e) =>
                        editor.updateSection(selected.id, {
                          props: { ...selected.props, [key]: e.target.value },
                        })
                      }
                    />
                  ) : typeof value === 'number' ? (
                    <input
                      type="number"
                      className="w-full border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      value={value}
                      onChange={(e) =>
                        editor.updateSection(selected.id, {
                          props: { ...selected.props, [key]: Number(e.target.value) },
                        })
                      }
                    />
                  ) : (
                    <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto">
                      {JSON.stringify(value, null, 2)}
                    </pre>
                  )}
                </div>
              ))}

              <div className="border-t pt-3 mt-4">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selected.visible}
                    onChange={() => toggleVisibility(selected.id)}
                    className="rounded"
                  />
                  显示此组件
                </label>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400 text-sm mt-20">
              <div className="text-3xl mb-2">⬅️</div>
              <p>点击左侧组件<br />编辑其属性</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
