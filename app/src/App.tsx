import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from '@/ui/components/shared/Toast'
import TemplateListPage from '@/ui/pages/TemplateListPage'
import TemplateEditorPage from '@/ui/pages/TemplateEditorPage'
import DataMappingPage from '@/ui/pages/DataMappingPage'
import ExportPreviewPage from '@/ui/pages/ExportPreviewPage'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/templates" replace />} />
        <Route path="/templates" element={<TemplateListPage />} />
        <Route path="/templates/:id/edit" element={<TemplateEditorPage />} />
        <Route path="/templates/:id/data" element={<DataMappingPage />} />
        <Route path="/templates/:id/export" element={<ExportPreviewPage />} />
      </Routes>
      <ToastContainer />
    </>
  )
}
