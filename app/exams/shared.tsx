import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'

export function showDialog(dialog: HTMLDialogElement, content: ReactNode, wide = false) {
  const node = document.createElement('div')
  node.style.display = 'contents'
  node.dataset.examDialog = ''
  dialog.replaceChildren(node)
  dialog.classList.toggle('wide', wide)
  const root = createRoot(node)
  flushSync(() => root.render(content))
  const observer = new MutationObserver(cleanup)
  observer.observe(dialog, { childList: true })
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  function cleanup() {
    if (dialog.open && node.isConnected) return
    observer.disconnect()
    root.unmount()
    node.remove()
    dialog.removeEventListener('close', cleanup)
  }
  dialog.addEventListener('close', cleanup)
}
export function useRefresh() {
  return useReducer((n) => n + 1, 0)[1]
}
export function shuffled<T>(items: T[]) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
export const range = (count: number, offset = 0) => Array.from({ length: count }, (_, i) => i + offset)
export const pad = (n: number) => String(n).padStart(2, '0')
export const remaining = (end: number) => Math.max(0, Math.ceil((end - Date.now()) / 1000))
export const duration = (seconds: number) => pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60)
export function watchTime(tick: () => void) {
  const interval = window.setInterval(tick, 500)
  document.addEventListener('visibilitychange', tick)
  window.addEventListener('pageshow', tick)
  return () => {
    clearInterval(interval)
    document.removeEventListener('visibilitychange', tick)
    window.removeEventListener('pageshow', tick)
  }
}
export function Clock({
  end,
  id = 'time',
  className = '',
  warning = '',
}: {
  end: number
  id?: string
  className?: string
  warning?: 'law' | 'crm' | ''
}) {
  const [seconds, setSeconds] = useState(() => remaining(end))
  useEffect(() => watchTime(() => setSeconds(remaining(end))), [end])
  const urgent =
    warning === 'law' && seconds <= 180 ? ' urgent' : warning === 'crm' && seconds < 300 ? ' red' : ''
  return (
    <span id={id} className={className + urgent}>
      {duration(seconds)}
    </span>
  )
}
