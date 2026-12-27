import type { ReactNode, ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Header } from '../shared/Header'
import { Footer } from '../shared/Footer'
import { paths, type SymbolName } from '../shared/icons'
import { remember, connectCloud, type CourseId } from '../shared/store'
import { ThemeButton, theme, dark, flip } from '../shared/theme'
import { initializeHistory, courseHistory } from '../shared/history'

type EngineId = Exclude<CourseId, 'CS114'>

function Subject({ id }: { id: EngineId }) {
  let tools: ReactNode, content: ReactNode
  switch (id) {
    case 'EC213':
      tools = <div id="header" />
      content = (
        <>
          <main className="wrap" id="main" />
          <dialog id="dlg" aria-labelledby="dialogTitle" />
          <div id="toast" role="status" />
        </>
      )
      break
    case 'EC229':
      tools = (
        <>
          <nav className="nav uit-nav" aria-label="Chức năng chính" />
          <div className="flex tools" />
        </>
      )
      content = (
        <>
          <main className="wrap" id="app" />
          <footer className="wrap line foot">
            <span>EC229.R11 · Pháp luật trong thương mại điện tử</span>
            <button className="text" data-a="go sources">
              Tài liệu và căn cứ pháp luật
            </button>
          </footer>
          <dialog id="dlg" />
          <div id="snack" role="status" aria-live="polite" />
          <section id="paper" />
        </>
      )
      break
    case 'EC312':
      tools = <div id="course-tools" style={{ display: 'contents' }} />
      content = (
        <>
          <main id="main" />
          <div id="print" />
          <dialog id="modal" />
          <div id="toast" role="status" />
        </>
      )
      break
    case 'IS336':
      tools = (
        <>
          <nav id="menu" className="uit-nav" aria-label="Ôn thi ERP" />
          <ThemeButton />
        </>
      )
      content = (
        <main>
          <div className="top">
            <span id="crumb" />
            <span id="clock" />
          </div>
          <section id="app" />
        </main>
      )
  }
  return (
    <>
      <Header id={id}>{tools}</Header>
      {content}
      <Footer />
    </>
  )
}
// The question engines own their answer and timer DOM. React owns the shell and
// the current overview. Release the nested root when an engine opens a paper.
export function boot<Props extends object>(
  id: EngineId,
  src: string,
  art: ReactNode,
  Overview: ComponentType<Props & { art: ReactNode }>,
) {
  initializeHistory(id)
  const shell = createRoot(document.body)
  flushSync(() => shell.render(<Subject id={id} />))
  function overview(props: Props) {
    const node = document.getElementById('overview')!
    node.style.display = 'contents'
    const root = createRoot(node)
    flushSync(() => root.render(<Overview {...props} art={art} />))
    const observer = new MutationObserver(() => {
      if (!node.isConnected) {
        observer.disconnect()
        root.unmount()
      }
    })
    observer.observe(node.parentElement!, { childList: true })
  }
  const icon = (name: SymbolName) =>
    `<svg class="u-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
  const modeButton = (custom = 'data-ui-theme') =>
    `<button type="button" class="u-mode icon" aria-label="Đổi giao diện sáng tối" title="Đổi giao diện sáng tối" aria-pressed="${dark()}" ${custom}>${icon(dark() ? 'sun' : 'moon')}</button>`
  addEventListener('uit-theme', () => {
    document.querySelectorAll('.u-mode:not(.u-switch .u-mode)').forEach((el) => {
      el.innerHTML = icon(dark() ? 'sun' : 'moon')
      el.setAttribute('aria-pressed', String(dark()))
    })
  })
  if (id === 'EC229')
    document.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('[data-ui-theme]')) flip()
    })
  Object.assign(window, {
    UIT: Object.freeze({ icon, theme, flip, modeButton, courseHistory, remember, overview }),
  })
  // Classic scripts allow existing inline quiz handlers to keep their lexical scope.
  const script = document.createElement('script')
  script.src = src
  script.onload = connectCloud
  script.onerror = () => {
    const main = document.querySelector('main')!
    main.textContent = 'Chưa tải được môn học. '
    const retry = document.createElement('button')
    retry.textContent = 'Tải lại'
    retry.onclick = () => location.reload()
    main.append(retry)
  }
  document.head.append(script)
}
