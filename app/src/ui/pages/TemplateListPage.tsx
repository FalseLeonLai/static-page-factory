import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '@/ui/components/shared/Header'
import Button from '@/ui/components/shared/Button'
import Modal from '@/ui/components/shared/Modal'
import { useToastStore } from '@/ui/components/shared/Toast'
import { useTemplateStore } from '@/store/useTemplateStore'
import { useEditorStore } from '@/store/useEditorStore'

export default function TemplateListPage() {
  const navigate = useNavigate()
  const { templates, loading, load, create, remove, duplicate } = useTemplateStore()
  const { clearProject } = useEditorStore()
  const toast = useToastStore((s) => s.add)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [newName, setNewName] = useState('')

  useEffect(() => {
    load()
  }, [load])

  const handleCreate = async () => {
    const name = newName.trim() || '新模板'
    const tpl = await create(name)
    setNewName('')
    navigate(`/templates/${tpl.id}/edit`)
  }

  const handleEdit = (id: string) => {
    clearProject()
    navigate(`/templates/${id}/edit`)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    await remove(deleteId)
    setDeleteId(null)
    toast('模板已删除', 'success')
  }

  const handleDuplicate = async (id: string) => {
    const copy = await duplicate(id)
    if (copy) toast('模板已复制', 'success')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        加载中…
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="模板列表"
        actions={
          <Button onClick={() => setNewName('') || true} size="sm">
            + 新建模板
          </Button>
        }
      />

      <main className="max-w-6xl mx-auto p-6">
        {templates.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-4xl mb-3">📄</div>
            <p className="text-gray-500 mb-4">还没有模板，创建一个开始吧</p>
            <div className="flex items-center justify-center gap-2">
              <input
                className="border rounded-lg px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="模板名称"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              />
              <Button onClick={handleCreate}>创建</Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleEdit(tpl.id)}
              >
                <div className="aspect-video bg-gradient-to-br from-primary-500 to-primary-300 flex items-center justify-center text-white text-2xl">
                  📄
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm truncate">{tpl.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {tpl.sections.length} 个组件 · {new Date(tpl.updatedAt).toLocaleDateString('zh-CN')}
                  </p>
                  <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(tpl.id)}>
                      编辑
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDuplicate(tpl.id)}>
                      复制
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-600"
                      onClick={() => setDeleteId(tpl.id)}
                    >
                      删除
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* 新建卡片 */}
            <div
              className="bg-white rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center aspect-[4/3] hover:border-primary-400 hover:bg-primary-50/30 transition-colors cursor-pointer"
              onClick={() => setNewName('')}
            >
              <div className="text-center text-gray-400">
                <div className="text-2xl mb-1">+</div>
                <div className="text-sm">新建模板</div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="确认删除">
        <p className="text-gray-600 text-sm mb-4">删除后不可恢复，确定要删除这个模板吗？</p>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>取消</Button>
          <Button variant="primary" className="bg-red-600 hover:bg-red-700" onClick={handleDelete}>删除</Button>
        </div>
      </Modal>
    </div>
  )
}
