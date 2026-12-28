import { MoreCourses, Bulletin } from '../portal/Portal'
import { useEffect, useRef, type ReactNode } from 'react'
import { courses, ids, url, type CourseId } from './store'
import { Glyph, Logo } from './icons'

export function Header({ id, children }: { id: CourseId; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const picker = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const menu = picker.current!,
      header = ref.current!
    const close = (e: Event) => {
      if (!menu.contains(e.target as Node)) menu.open = false
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false
        menu.querySelector('summary')?.focus()
      }
    }
    const phone = matchMedia('(max-width:710px) and (min-height:560px)')
    let anchor = 0
    function show() {
      header.classList.remove('reading-down')
    }
    function update() {
      const y = Math.max(0, scrollY)
      if (y < 108 || !phone.matches || menu.open) show()
      else {
        if (Math.abs(y - anchor) < 14) return
        header.classList.toggle('reading-down', y > anchor)
      }
      anchor = y
    }
    const controller = new AbortController()
    const { signal } = controller
    document.addEventListener('click', close, { signal })
    document.addEventListener('focusin', close, { signal })
    document.addEventListener('keydown', escape, { signal })
    window.addEventListener('scroll', update, { passive: true, signal })
    phone.addEventListener('change', update, { signal })
    header.addEventListener('focusin', show, { signal })
    update()
    return () => controller.abort()
  }, [])
  return (
    <>
      <header
        ref={ref}
        className="uit-head"
        id={id === 'CS114' ? 'csbar' : id === 'EC312' ? 'header' : undefined}
      >
        <div className="uit-bar">
          <div className="uit-first">
            <a className="uit-home" title="Về trang chủ" aria-label="Trang chủ" href="./">
              <span>
                <Logo />
              </span>
              <span>Trang chủ</span>
            </a>
            <details ref={picker} className="uit-pick">
              <summary title="Chuyển môn" aria-label={'Chuyển môn, đang học ' + id}>
                {id} <Glyph d="m5 9 7 7 7-7" />
              </summary>
              <div className="uit-list">
                {ids.map((code) => (
                  <a key={code} href={url(code)} aria-current={code === id ? 'page' : undefined}>
                    <b>{code}</b>
                    {courses[code].name}
                  </a>
                ))}
                <MoreCourses />
              </div>
            </details>
          </div>
          {children}
        </div>
      </header>
      <Bulletin course={id} />
    </>
  )
}
