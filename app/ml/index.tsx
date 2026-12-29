import { entries } from '../portal/native'
import { library } from '../portal/public'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Footer } from '../shared/Footer'
import { Header } from '../shared/Header'
import { ThemeButton } from '../shared/theme'
import { Glyph, Icon } from '../shared/icons'
import { store, marksKey, remember, connectCloud } from '../shared/store'
import { initializeHistory, courseHistory } from '../shared/history'
import chapters from './chapters.json'
import { Sheet, ReadAll, wordFile } from './Sheet'
import { Dashboard, pad } from './Dashboard'

entries('CS114', chapters, library.edits)
initializeHistory('CS114')
const navigation = courseHistory(null, (path) => path.split('/')[0])
const modes = [
  ['paper', 'Giải đề gốc'],
  ['pen', 'Luyện lý thuyết'],
  ['book', 'Đọc toàn bộ'],
] as const
function marks(): Record<number, boolean> {
  try {
    return JSON.parse(store.getItem(marksKey) || '{}') || {}
  } catch {
    return {}
  }
}
function bounded(n: number, size: number) {
  return Number.isInteger(n) && n >= 0 && n < size ? n : 0
}
function current() {
  const path = location.hash.slice(1),
    [m, i] = path.split('/').map(Number)
  return {
    mode: !path || path === 'home' ? -1 : bounded(m, modes.length),
    index: bounded(i, chapters.length),
  }
}
function MachineLearning() {
  const [route, setRoute] = useState(current)
  const [english, setEnglish] = useState(false)
  const { index, mode } = route,
    home = mode === -1
  const [bookmarks, setBookmarks] = useState(marks)
  const saved = !!bookmarks[index],
    title = (saved ? 'Bỏ lưu câu ' : 'Lưu câu ') + (index + 1)
  const scrolling = useRef(false)
  function navigate(m: number, i: number) {
    navigation.record(m + '/' + i)
    setRoute({ mode: m, index: i })
  }
  function toggle() {
    const next = marks()
    if (next[index]) delete next[index]
    else next[index] = true
    try {
      store.setItem(marksKey, JSON.stringify(next))
      setBookmarks(next)
    } catch {
      alert('Không thể lưu dấu trang trên trình duyệt này.')
    }
  }
  useLayoutEffect(
    () =>
      navigation.start(() => {
        const next = current()
        setRoute(next)
        if (next.mode >= 0) navigation.record(next.mode + '/' + next.index)
      }),
    [],
  )
  useLayoutEffect(() => {
    document.body.classList.toggle('cs-overview', home)
    remember('CS114', home ? 'home' : mode + '/' + index)
    if (!scrolling.current) {
      if (mode === 2 && index) document.getElementById('c' + index)?.scrollIntoView()
      else scrollTo(0, 0)
    }
    scrolling.current = false
  }, [route, home, mode, index])
  useEffect(() => {
    const controller = new AbortController(),
      { signal } = controller
    addEventListener('storage', () => setBookmarks(marks()), { signal })
    addEventListener(
      'pageshow',
      (e) => {
        if (e.persisted) {
          setBookmarks(marks())
          remember('CS114', location.hash.slice(1) || 'home')
        }
      },
      { signal },
    )
    return () => controller.abort()
  }, [])
  useEffect(() => {
    if (mode !== 2) return
    let frame = 0
    function onScroll() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        let i = 0
        while (
          i + 1 < chapters.length &&
          (document.getElementById('c' + (i + 1))?.getBoundingClientRect().top ?? Infinity) <
            innerHeight * 0.32
        )
          i++
        if (i !== index) {
          scrolling.current = true
          navigation.record('2/' + i, true)
          setRoute({ mode: 2, index: i })
        }
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [mode, index])
  return (
    <>
      <Header id="CS114">
        <nav className="uit-nav" aria-label="Ôn thi Máy học">
          <a href="#home" id="cs-overview-link" className={home ? 'on' : ''}>
            <Icon name="home" />
            Tổng quan
          </a>
          {modes.map(([symbol, label], i) => (
            <button
              key={i}
              data-mode={i}
              onClick={() => navigate(i, index)}
              className={i === mode ? 'on' : ''}
            >
              <Icon name={symbol} />
              {label}
            </button>
          ))}
        </nav>
        <div className="uit-actions">
          <button
            className="uit-button"
            id="cs-save"
            hidden={home}
            onClick={toggle}
            aria-pressed={saved}
            title={title}
            aria-label={title}
          >
            <Glyph d="M6 3h12v18l-6-4-6 4Z" />
            <span>{saved ? 'Đã lưu' : 'Lưu câu'}</span>
          </button>
          <button
            className="uit-button"
            id="csprint"
            title="In / PDF"
            aria-label="In / PDF"
            onClick={() => window.print()}
          >
            <Glyph d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Zm11-2h1" /> <span>In / PDF</span>
          </button>
          <ThemeButton />
        </div>
      </Header>
      <main>
        <div id="cs-overview" hidden={!home}>
          {home && <Dashboard marks={bookmarks} />}
        </div>
        {!home && (
          <>
            <aside id="menu">
              <div className="tag">Mục lục</div>
              {chapters.map((t, j) => (
                <button
                  key={j}
                  className={j === index ? 'on' : ''}
                  onClick={() => navigate(mode, j)}
                >
                  <b>{pad(j)}</b>
                  {t.name}
                </button>
              ))}
              <div className="tip">
                <a className="ml-download" {...wordFile}>
                  <Icon name="download" /> Tải đề Word
                </a>
                Đề gồm 10 câu, 36 ý. Phần luyện thêm gồm 20 câu lý thuyết tự soạn. Dùng In / PDF để
                lưu trọn bộ lời giải.
              </div>
            </aside>
            <select
              id="mobile"
              aria-label="Chọn câu"
              value={index}
              onChange={(e) => navigate(mode, Number(e.target.value))}
            >
              {chapters.map((t, j) => (
                <option key={j} value={j}>
                  {j + 1}. {t.name}
                </option>
              ))}
            </select>
            <article id="page">
              {mode === 2 ? (
                <ReadAll english={english} setEnglish={setEnglish} />
              ) : (
                <>
                  <Sheet
                    key={mode + '-' + index}
                    i={index}
                    extra={mode === 1}
                    english={english}
                    setEnglish={setEnglish}
                  />
                  <div className="row">
                    <button disabled={index === 0} onClick={() => navigate(mode, index - 1)}>
                      ← Câu trước
                    </button>
                    <button onClick={() => navigate(mode ? 0 : 1, index)}>
                      {mode ? 'Xem đề gốc' : 'Lý thuyết liên quan'}
                    </button>
                    <button
                      className="end"
                      onClick={() => navigate(mode, (index + 1) % chapters.length)}
                    >
                      {index === 9 ? 'Về câu 1' : 'Câu tiếp →'}
                    </button>
                  </div>
                </>
              )}
              <footer>
                Nguồn đề gốc · <a {...wordFile}>CS114 – Đề ôn tập.docx</a>. Lời giải được biên soạn
                để tự đối chiếu. Trang không tự chấm văn bản tự luận. Bản in gồm lời giải và câu mở
                rộng, không kèm ghi chú cá nhân.
              </footer>
            </article>
          </>
        )}
      </main>
      <div id="printing">
        <ReadAll print english={english} />
      </div>
      <Footer />
    </>
  )
}
const root = createRoot(document.body)
flushSync(() => root.render(<MachineLearning />))
connectCloud()
