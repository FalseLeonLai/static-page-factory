import { useEffect, useState } from 'react'
import { create } from 'zustand'

interface ToastItem {
  id: number
  message: string
  type: 'info' | 'success' | 'error'
}

let nextId = 1

export const useToastStore = create<{
  toasts: ToastItem[]
  add: (message: string, type?: ToastItem['type']) => void
}>((set) => ({
  toasts: [],
  add: (message, type = 'info') => {
    const id = nextId++
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 3000)
  },
}))

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts)

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <Toast key={t.id} item={t} />
      ))}
    </div>
  )
}

function Toast({ item }: { item: ToastItem }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  const colors = {
    info: 'bg-gray-800 text-white',
    success: 'bg-green-600 text-white',
    error: 'bg-red-600 text-white',
  }

  return (
    <div
      className={`${colors[item.type]} px-4 py-2 rounded-lg shadow-lg text-sm transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      {item.message}
    </div>
  )
}
