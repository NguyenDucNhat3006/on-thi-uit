import { site, publication, extraCourses, library } from '../portal/public'
import { Bulletin } from '../portal/Portal'
import { lesson } from '../portal/model'
import { useState, useMemo, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { courses, ids, url, connectCloud, type CourseId } from '../shared/store'
import { ThemeButton } from '../shared/theme'
import { Glyph, Logo } from '../shared/icons'
import { Progress, Panel, Shortcut } from '../shared/Panels'
import { Footer } from '../shared/Footer'
import { snapshot, type Snapshot } from './progress'
import { search, type Result } from './search'
import Welcome from '../art/Welcome'
import EC229 from '../art/EC229'
import IS336 from '../art/IS336'
import CS114 from '../art/CS114'
import EC312 from '../art/EC312'
import EC213 from '../art/EC213'

const art = { EC229, IS336, CS114, EC312, EC213 }
const symbols = { EC229: 'book', IS336: 'layers', CS114: 'pen', EC312: 'paper', EC213: 'cards' } as const
const arrow = <Glyph d="M3.5 12h17m-7-7 7 7-7 7" />
const next = <Glyph d="m9 5 7 7-7 7" />
const timeIcon = <Glyph d="M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0ZM12 6.8V12l3.5 2" />
const magnifier = <Glyph d="M18.5 10.5A8 8 0 1 1 2.5 10.5a8 8 0 1 1 16 0ZM16 16l5 5" />
const bookmark = <Glyph d="M6 3h12v18l-6-4-6 4Z" />
const tabs = [
  ['#chon-mon', 'Chọn môn', <Glyph d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />],
  ['#tien-do', 'Tiến độ', <Glyph d="M3 3v18h18M8 16v-4m5 4V5m5 11V9" />],
  ['#da-luu', 'Đã lưu', bookmark],
] as const
const phone = matchMedia('(max-width:710px)')
const layoutKey = () => 'uit.course-layout.' + (phone.matches ? 'phone' : 'desktop')
function readLayout() {
  try {
    return localStorage.getItem(layoutKey()) !== 'cards'
  } catch {
    return true
  }
}
function section() {
  return ['#tien-do', '#da-luu'].includes(location.hash) ? location.hash : '#chon-mon'
}
function today() {
  const date = new Date(),
    day = date.toLocaleDateString('vi-VN', { weekday: 'long' })
  return (
    day.charAt(0).toUpperCase() +
    day.slice(1) +
    ', ' +
    date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
  )
}
function CourseCard({ id }: { id: CourseId }) {
  const { name, time, desc } = courses[id],
    Picture = art[id]
  return (
    <a className="course" data-id={id} href={url(id)}>
      <span className="subject-art">
        <Picture />
      </span>
      <div className="info">
        <span className="code">{id}</span>
        <span className="reading">
          {time ? timeIcon : <Glyph d="m4 16 13-13 4 4-13 13-5 1ZM14 6l4 4" />} {time || 'Tự luận'}
        </span>
      </div>
      <h3>{name}</h3>
      <p>{desc}</p>
      <span className="enter">
        <span>Vào ôn tập</span>
        {arrow}
      </span>
    </a>
  )
}
function RecordCard({ id, stats }: { id: CourseId; stats: Snapshot['stats'] }) {
  const { n, total, label, info } = stats[id]
  return (
    <a className="record" href={url(id)}>
      <div className="summary-head">
        <span className="code">{id}</span>
        {arrow}
      </div>
      <h3>{courses[id].name}</h3>
      <div className="summary-count">
        <span>{label}</span>
        <b>
          {n} / {total}
        </b>
      </div>
      <div className="track">
        <span style={{ width: Math.min(100, (n / total) * 100) + '%' }} />
      </div>
      <small>{info}</small>
    </a>
  )
}
function Sidebar({ stats, extraStats, started, submitted, saved }: Snapshot) {
  return (
    <>
      <Progress
        n={started}
        total={ids.length + extraCourses.length}
        unit="Môn có tiến độ"
        detail="Đề đã nộp"
        value={submitted}
        caption="Đã ôn"
      >
        <Shortcut label="Xem tiến độ" icon="chart" color={0} action={{ href: '#tien-do' }} />
        <Shortcut
          label="Bài đã lưu"
          icon="save"
          color={3}
          action={{ href: '#da-luu' }}
          value={saved.length}
        />
      </Progress>
      <Panel title="Tiến độ từng môn">
        {ids.map((id, i) => (
          <Shortcut
            key={id}
            label={id}
            icon={symbols[id]}
            color={i}
            title={stats[id].label}
            action={{ href: url(id) }}
            value={stats[id].n + ' / ' + stats[id].total}
          />
        ))}
        {extraCourses.map((id) => (
          <Shortcut
            key={id}
            label={id}
            icon="book"
            color={0}
            title="Đề đã nộp"
            action={{ href: lesson(id) }}
            value={extraStats[id].n + ' / ' + extraStats[id].total}
          />
        ))}
      </Panel>
    </>
  )
}
function Rows({ rows, reset, query }: { rows: Result[]; reset: () => void; query: string }) {
  if (rows.length)
    return (
      <div className="result-set">
        {rows.map(({ id, path, title, type }) => (
          <a key={id + ':' + path} className="result" href={url(id, path)}>
            <span className="code">{id}</span>
            <span>
              <b>{title}</b>
              <small>{type}</small>
            </span>
            {next}
          </a>
        ))}
      </div>
    )
  if (query)
    return (
      <div className="guide">
        {magnifier}
        <h3>Chưa tìm thấy bài phù hợp</h3>
        <p>Thử tìm bằng mã môn hoặc từ khóa ngắn hơn, như “thuế”, “ERP” hay “KNN”.</p>
        <button
          className="resume"
          id="reset"
          onClick={() => {
            reset()
            location.hash = 'chon-mon'
          }}
        >
          Xem lại các môn
        </button>
      </div>
    )
  return (
    <div className="guide">
      {bookmark}
      <h3>Bạn chưa lưu bài nào</h3>
      <p>Chọn dấu trang hoặc nút “Lưu câu” trong từng môn để ôn lại tại đây.</p>
      <a className="resume" href="#chon-mon">
        Chọn môn học {arrow}
      </a>
    </div>
  )
}
const pageSize = 24
function Home() {
  const [data, setData] = useState(snapshot)
  const [input, setInput] = useState(''),
    [hash, setHash] = useState(section)
  const [list, setList] = useState(readLayout),
    [visible, setVisible] = useState(pageSize)
  const [filter, setFilter] = useState('')
  const box = useRef<HTMLInputElement>(null),
    results = useRef<HTMLDivElement>(null)
  const query = input.trim(),
    choosing = !query && hash === '#chon-mon'
  const { running, saved, stats, extraStats, last } = data
  const rows = useMemo(
    () => (query ? search(query) : hash === '#da-luu' ? saved : []),
    [query, hash, saved],
  )
  const options = [...ids, ...extraCourses].filter((id) => rows.some((t) => t.id === id))
  const selected = options.find((id) => id === filter)
  const matched = selected ? rows.filter((t) => t.id === selected) : rows
  const title = query
    ? matched.length + ' kết quả'
    : choosing
      ? 'Chọn môn học'
      : hash === '#da-luu'
        ? 'Đã lưu'
        : 'Tiến độ ôn tập'
  function change(text: string) {
    setInput(text)
    setFilter('')
    setVisible(pageSize)
  }
  function reset() {
    box.current?.blur()
    change('')
    scrollTo(0, 0)
  }
  function layout() {
    try {
      localStorage.setItem(layoutKey(), list ? 'cards' : 'list')
    } catch {}
    setList(!list)
  }
  useEffect(() => {
    const controller = new AbortController(),
      { signal } = controller
    const refresh = () => setData(snapshot())
    phone.addEventListener('change', () => setList(readLayout()), { signal })
    addEventListener('storage', refresh, { signal })
    addEventListener('uit-render', refresh, { signal })
    addEventListener(
      'pageshow',
      (e) => {
        if (e.persisted) refresh()
      },
      { signal },
    )
    addEventListener(
      'hashchange',
      () => {
        reset()
        setHash(section())
        refresh()
      },
      { signal },
    )
    document.addEventListener(
      'keydown',
      (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault()
          box.current?.focus()
          box.current?.select()
        } else if (e.key === 'Escape' && box.current?.value) {
          change('')
          box.current.focus()
        }
      },
      { signal },
    )
    return () => controller.abort()
  }, [])
  return (
    <>
      <header className="mast">
        <div className="bounds bar">
          <a className="identity" href="#chon-mon" onClick={reset}>
            <span className="emblem">
              <Logo />
            </span>
            {site.name}
          </a>
          <nav aria-label="Trang chính">
            {tabs.map(([href, text, graphic]) => (
              <a
                key={href}
                href={href}
                onClick={reset}
                aria-current={hash === href && !query ? 'page' : undefined}
              >
                {graphic}
                {text}
                {href === '#da-luu' && <span id="saved-count">{saved.length || ''}</span>}
              </a>
            ))}
          </nav>
          <div className="date" hidden>
            <Glyph d="M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 10h18" />
            <time id="today">{today()}</time>
          </div>
          <ThemeButton />
        </div>
      </header>
      <main className="bounds">
        <Bulletin />
        <section className="welcome" aria-labelledby="welcome-title">
          <div className="drawing">
            <Welcome />
          </div>
          <div className="intro">
            <div className="u-brow">
              <strong>UIT</strong>
              <span>{site.term}</span>
            </div>
            <h1 id="welcome-title">{site.title}</h1>
            <form
              role="search"
              id="finder"
              onClick={() => box.current?.focus()}
              onSubmit={(e) => {
                e.preventDefault()
                if (query) results.current?.querySelector('a')?.click()
                else box.current?.focus()
              }}
            >
              {magnifier}
              <input
                type="search"
                autoComplete="off"
                id="query"
                name="q"
                enterKeyHint="search"
                spellCheck={false}
                placeholder="Tìm môn học, chủ đề, câu hỏi…"
                aria-label="Tìm môn học, chủ đề, câu hỏi"
                aria-controls="results"
                ref={box}
                value={input}
                onChange={(e) => change(e.currentTarget.value)}
              />
              <kbd hidden={!!query}>Ctrl K</kbd>
              <button
                type="button"
                id="clear"
                aria-label="Xóa tìm kiếm"
                hidden={!query}
                onClick={() => change('')}
              >
                <Glyph d="M6 6l12 12M18 6 6 18" />
              </button>
            </form>
          </div>
        </section>
        <div id="running" hidden={!!query}>
          {running.map(({ code, path, end }) => {
            const ongoing = end > Date.now()
            return (
              <a key={code + path} className="live" href={url(code, path)}>
                {timeIcon} {code} · {ongoing ? 'Đề thi đang tính giờ' : 'Đề thi đã hết giờ'}
                <b>
                  {ongoing ? 'Tiếp tục làm bài' : 'Xem bài'} {next}
                </b>
              </a>
            )
          })}
        </div>
        <div id="hub" className={(list ? 'with-list ' : '') + (choosing ? 'choosing' : '')}>
          <section aria-labelledby="section-title">
            <div className="section-head">
              <h2 id="section-title" aria-live="polite">
                {title}
              </h2>
              <div id="continue">
                {choosing && last.id && [...ids, ...extraCourses].includes(last.id) && (
                  <a
                    className="resume"
                    href={url(last.id, /^[a-zA-Z0-9_/-]+$/.test(last.path || '') ? last.path : '')}
                  >
                    <Glyph d="M3 12a9 9 0 1 1 3 6.7M3 5v7h6m3-5v5l3 2" /> Học tiếp {last.id} {arrow}
                  </a>
                )}
              </div>
              <button
                type="button"
                id="layout"
                hidden={!choosing}
                onClick={layout}
                title={list ? 'Xem dạng thẻ' : 'Xem dạng danh sách'}
                aria-label="Hiển thị dạng danh sách"
                aria-pressed={list}
              >
                <svg className="ui rows-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.5 5h12m-12 7h12m-12 7h12M3.5 5H4m-.5 7H4m-.5 7H4" />
                </svg>
                <svg className="ui tiles-icon" viewBox="0 0 24 24" aria-hidden="true">
                  {[3, 14].map((x) =>
                    [3, 14].map((y) => (
                      <rect key={x + '-' + y} x={x} y={y} width="7" height="7" rx="1.4" />
                    )),
                  )}
                </svg>
              </button>
              <select
                id="filter-course"
                hidden={options.length < 2}
                aria-label="Lọc theo môn học"
                value={selected || ''}
                onChange={(e) => {
                  setFilter(e.target.value)
                  setVisible(pageSize)
                }}
              >
                <option value="">Tất cả môn</option>
                {options.map((id) => (
                  <option key={id}>{id}</option>
                ))}
              </select>
            </div>
            <div id="results" ref={results} className={list ? 'compact' : ''}>
              {query || hash === '#da-luu' ? (
                <Rows rows={matched.slice(0, visible)} reset={reset} query={query} />
              ) : (
                <div className={choosing ? 'grid courses' : 'grid'}>
                  {ids.map((id) =>
                    choosing ? (
                      <CourseCard key={id} id={id} />
                    ) : (
                      <RecordCard key={id} id={id} stats={stats} />
                    ),
                  )}
                  {extraCourses.map((id) => {
                    const c = publication.courses[id]
                    const progress = extraStats[id]
                    const resources = library.resources.filter((r) => r.course === id && !r.hidden)
                    return (
                      <a
                        key={id}
                        className={choosing ? 'course' : 'record'}
                        data-id={id}
                        href={lesson(id)}
                      >
                        {choosing && (
                          <span className="subject-art">
                            <EC213 />
                          </span>
                        )}
                        <div className="info">
                          <span className="code">{id}</span>
                          <span className="reading">{c.time}</span>
                        </div>
                        <h3>{c.name}</h3>
                        <p>
                          {choosing
                            ? c.desc || progress.total + ' đề thi · ' + resources.length + ' học liệu'
                            : progress.n +
                              ' / ' +
                              progress.total +
                              ' đề đã nộp · ' +
                              progress.known +
                              ' / ' +
                              resources.length +
                              ' học liệu đã thuộc'}
                        </p>
                        <span className="enter">
                          <span>Vào ôn tập</span>
                          {arrow}
                        </span>
                      </a>
                    )
                  })}
                </div>
              )}
            </div>
            <button
              type="button"
              id="more"
              hidden={visible >= matched.length}
              onClick={() => {
                flushSync(() => setVisible(visible + pageSize))
                results.current?.querySelectorAll('a')[visible]?.focus({ preventScroll: true })
              }}
            >
              Xem thêm
            </button>
          </section>
          <div className="u-sidebar" id="overview-stats">
            {choosing && <Sidebar {...data} />}
          </div>
        </div>
        <footer>
          <Glyph d="M3 4h18v12H3zM12 16v4M8 20h8" />
          <span id="storage">
            {data.restricted
              ? 'Không đọc được một số dữ liệu đã lưu. Hãy kiểm tra quyền lưu trên trình duyệt.'
              : 'Tiến độ và bài làm được lưu trên trình duyệt này.'}
          </span>
        </footer>
      </main>
      <Footer />
    </>
  )
}
const root = createRoot(document.body)
flushSync(() => root.render(<Home />))
connectCloud()
