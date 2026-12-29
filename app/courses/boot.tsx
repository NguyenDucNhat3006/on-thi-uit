import { Fragment, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Header } from '../shared/Header'
import { Footer } from '../shared/Footer'
import { type CourseId } from '../shared/store'
import { ThemeButton } from '../shared/theme'
import { initializeHistory } from '../shared/history'

type EngineId = Exclude<CourseId, 'CS114' | 'EC204'>

function Subject({ id, sources }: { id: EngineId; sources?: () => void }) {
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
            <button className="text" data-a="go sources" onClick={sources}>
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
const roots = new Map<string, Root>()
export function renderInto(selector: string, content: ReactNode) {
  let root = roots.get(selector)
  if (!root) {
    root = createRoot(document.querySelector(selector)!)
    roots.set(selector, root)
  }
  flushSync(() => root.render(content))
}
let revision = 0
export function screen(content: ReactNode) {
  // New activity, including the same exercise with new parameters, resets only its local controls.
  renderInto('#app, #main', <Fragment key={++revision}>{content}</Fragment>)
}
export function boot(id: EngineId, sources?: () => void) {
  initializeHistory(id)
  const shell = createRoot(document.body)
  flushSync(() => shell.render(<Subject id={id} sources={sources} />))
}
export function notifier(selector: string, duration: number) {
  let timer: number
  return (message: string) => {
    clearTimeout(timer)
    const el = document.querySelector<HTMLElement>(selector)!
    el.textContent = message
    timer = window.setTimeout(() => (el.textContent = ''), duration)
  }
}
