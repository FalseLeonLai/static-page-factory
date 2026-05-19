import { Link, useLocation } from 'react-router-dom'

interface HeaderProps {
  title?: string
  actions?: React.ReactNode
}

export default function Header({ title, actions }: HeaderProps) {
  const location = useLocation()
  const isHome = location.pathname === '/templates'

  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        {!isHome && (
          <Link to="/templates" className="text-gray-400 hover:text-gray-600 transition-colors">
            ← 返回
          </Link>
        )}
        <Link to="/templates" className="font-semibold text-gray-800">
          🔧 静态页面工厂
        </Link>
        {title && (
          <span className="text-gray-400 text-sm">/ {title}</span>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  )
}
