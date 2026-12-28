import { useSyncExternalStore } from 'react'
import { Icon } from './icons'
const key = 'uit.theme'
export const dark = () => document.documentElement.classList.contains('dark')
export function theme(fallback = false) {
  let value
  try {
    value = localStorage.getItem(key)
  } catch {}
  document.documentElement.classList.toggle('dark', value ? value === 'dark' : fallback)
  window.dispatchEvent(new Event('uit-theme'))
}
export function flip() {
  const next = !dark()
  try {
    localStorage.setItem(key, next ? 'dark' : 'light')
  } catch {}
  theme(next)
  return next
}
theme()
addEventListener('storage', (e) => {
  if (e.key === key) theme()
})
addEventListener('pageshow', (e) => {
  if (e.persisted) theme(dark())
})
function subscribe(change: () => void) {
  addEventListener('uit-theme', change)
  return () => removeEventListener('uit-theme', change)
}
export function ModeButton({ toggle = flip }: { toggle?: () => void }) {
  const night = useSyncExternalStore(subscribe, dark)
  return (
    <button
      className="u-mode icon"
      type="button"
      data-ui-theme=""
      onClick={toggle}
      title="Đổi giao diện sáng tối"
      aria-label="Đổi giao diện sáng tối"
      aria-pressed={night}
    >
      <Icon name={night ? 'sun' : 'moon'} />
    </button>
  )
}
export function ThemeButton() {
  return (
    <div className="u-switch" data-theme-slot="">
      <ModeButton />
    </div>
  )
}
