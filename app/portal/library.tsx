import { StillLife } from '../shared/Volume'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { store, connectCloud, remember, type CourseId } from '../shared/store'
import { Footer } from '../shared/Footer'
import { ModeButton } from '../shared/theme'
import { Clock, watchTime } from '../exams/shared'
import { Bulletin } from './Portal'
import { lesson, safeLink, type Resource, type Paper } from './model'
import { site, publication, logo, library } from './public'
import './studio.css'

type Run = {
  course: string
  title: string
  start: number
  end: number
  submitted: number
  answers: Record<string, number | string>
  marks: Record<string, boolean>
  miss: Record<string, boolean>
}
type Work = { runs: Record<string, Run>; known: Record<string, boolean> }
function read(): Work {
  try {
    return { runs: {}, known: {}, ...JSON.parse(store.getItem('uit.library') || '{}') }
  } catch {
    return { runs: {}, known: {} }
  }
}
function save(d: Work) {
  try {
    store.setItem('uit.library', JSON.stringify(d))
  } catch {
    alert('Trình duyệt chưa lưu được bài. Hãy giữ trang này mở.')
  }
}
const back = (code: string) => (
  <a className="act" href={lesson(code)}>
    ← Thư viện {code}
  </a>
)
function Sheet({ paper }: { paper: Paper }) {
  const key = paper.id + '-' + paper.revision
  const [run, set] = useState<Run | undefined>(() => read().runs[key])
  const [conflict, notify] = useState(false)
  function start() {
    const t = Date.now(),
      d = read()
    if (JSON.stringify(d.runs[key]) !== JSON.stringify(run)) {
      notify(true)
      return
    }
    const x: Run = {
      course: paper.course,
      title: paper.title,
      start: t,
      end: paper.minutes ? t + paper.minutes * 60000 : 0,
      submitted: 0,
      answers: {},
      marks: {},
      miss: {},
    }
    if (d.runs[key]?.submitted) d.runs[key + '-' + d.runs[key].start] = d.runs[key]
    d.runs[key] = x
    save(d)
    set(x)
    scrollTo(0, 0)
  }
  function persist(x: Run) {
    const d = read()
    if (d.runs[key]?.start !== x.start || (d.runs[key].submitted && !x.submitted)) {
      notify(true)
      return
    }
    d.runs[key] = x
    save(d)
    set(x)
  }
  function finish() {
    if (!run || run.submitted) return
    const miss: Run['miss'] = {}
    for (const q of paper.questions) if (q.options.length) miss[q.id] = run.answers[q.id] !== q.answer
    persist({ ...run, miss, submitted: Date.now() })
    scrollTo(0, 0)
  }
  function answer(id: string, v: number | string) {
    if (!run || run.submitted) return
    if (run.end && run.end <= Date.now()) return finish()
    persist({ ...run, answers: { ...run.answers, [id]: v } })
  }
  useEffect(() => {
    if (!run?.end || run.submitted) return
    const tick = () => {
      if (Date.now() >= run.end) finish()
    }
    tick()
    return watchTime(tick)
  }, [run])
  useEffect(() => {
    function compare() {
      const updated = read().runs[key]
      if (!run && updated) set(updated)
      else if (JSON.stringify(updated) !== JSON.stringify(run)) notify(true)
    }
    addEventListener('uit-render', compare)
    return () => removeEventListener('uit-render', compare)
  }, [key, run])
  const n = paper.questions.length
  const score = run
    ? paper.questions.filter((q) => (q.options.length ? !run.miss[q.id] : run.marks[q.id])).length
    : 0
  return (
    <article className="stack">
      <div className="toolsrow">
        {back(paper.course)}
        <span className="grow" />
        {!!run?.end && !run.submitted && <Clock end={run.end} />}
      </div>
      {conflict && (
        <section className="message">
          Bài đã thay đổi trên thiết bị khác. <button onClick={() => location.reload()}>Cập nhật</button>
        </section>
      )}
      <div className="hero-admin">
        <StillLife />
        <div>
          <b>
            {paper.course} · {n} câu · {paper.minutes ? paper.minutes + ' phút' : 'Không giới hạn'}
          </b>
          <h2>{paper.title}</h2>
          {run?.submitted ? (
            <p>
              {score} / {n} câu đạt · {Number(((10 * score) / n).toFixed(2))} / 10 điểm
            </p>
          ) : (
            <p>
              {run
                ? 'Đã trả lời ' +
                  Object.values(run.answers).filter((v) => String(v).trim()).length +
                  ' / ' +
                  n +
                  ' câu'
                : 'Tự chấm câu tự luận theo gợi ý sau khi nộp.'}
            </p>
          )}
        </div>
        {!run ? (
          <button disabled={conflict} onClick={start}>
            Bắt đầu
          </button>
        ) : run.submitted ? (
          <button onClick={start} disabled={conflict}>
            Làm lại
          </button>
        ) : null}
      </div>
      {run &&
        paper.questions.map((q, i) => (
          <section className="box stack" key={q.id}>
            <b className="prose">
              Câu {i + 1}. {q.prompt}
            </b>
            {q.options.length ? (
              q.options.map((o, j) => (
                <label key={j} className="option">
                  <input
                    type="radio"
                    disabled={!!run.submitted || conflict}
                    checked={run.answers[q.id] === j}
                    name={q.id}
                    onChange={() => answer(q.id, j)}
                  />
                  {'ABCD'[j]}. {o}
                </label>
              ))
            ) : (
              <textarea
                rows={6}
                aria-label={'Tự luận ' + (i + 1)}
                maxLength={9000}
                value={run.answers[q.id] ?? ''}
                disabled={!!run.submitted || conflict}
                onChange={(e) => answer(q.id, e.target.value)}
              />
            )}
            {!!run.submitted && (
              <div className="soft prose">
                <b>
                  {q.options.length
                    ? (run.miss[q.id] ? 'Chưa đúng' : 'Chính xác') + ' · Đáp án ' + 'ABCD'[q.answer]
                    : 'Gợi ý trả lời'}
                </b>
                <p>{q.explain}</p>
                {!q.options.length && (
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={!!run.marks[q.id]}
                      disabled={conflict}
                      onChange={(e) =>
                        persist({ ...run, marks: { ...run.marks, [q.id]: e.target.checked } })
                      }
                    />{' '}
                    Tôi đã trả lời đúng
                  </label>
                )}
              </div>
            )}
          </section>
        ))}
      {run && !run.submitted && (
        <button
          className="primary"
          disabled={conflict}
          onClick={() => {
            if (confirm('Nộp bài để xem đáp án?')) finish()
          }}
        >
          Nộp bài
        </button>
      )}
    </article>
  )
}
function Reader({ item }: { item: Resource }) {
  const [turned, flip] = useState(false),
    [known, set] = useState(!!read().known[item.id])
  const card = item.kind === 'card'
  const cards = library.resources.filter(
    (r) => r.course === item.course && r.kind === 'card' && !r.hidden,
  )
  const next = cards[(cards.indexOf(item) + 1) % cards.length]
  return (
    <div className="stack">
      <div>{back(item.course)}</div>
      <article className="box stack">
        <h1>{item.title}</h1>
        {(!card || turned) && <p className="prose">{item.body}</p>}
        <div className="toolsrow">
          {card && (
            <button className="primary" onClick={() => flip(!turned)}>
              {turned ? 'Mặt trước' : 'Lật thẻ'}
            </button>
          )}
          {safeLink(item.url) && (
            <a className="act" href={safeLink(item.url)} target="_blank" rel="noopener noreferrer">
              Mở tài liệu ↗
            </a>
          )}
          <button
            onClick={() => {
              const d = read()
              d.known[item.id] = !known
              save(d)
              set(!known)
            }}
          >
            {known ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'}
          </button>
          {card && next && next !== item && (
            <a className="act" href={lesson(item.course, next.id)}>
              Thẻ tiếp →
            </a>
          )}
        </div>
      </article>
    </div>
  )
}
function App() {
  const [path, route] = useState(location.hash),
    [, refresh] = useState(0)
  useEffect(() => {
    function move() {
      route(location.hash)
      scrollTo(0, 0)
    }
    function update() {
      refresh((v) => v + 1)
    }
    addEventListener('hashchange', move)
    addEventListener('uit-render', update)
    return () => {
      removeEventListener('hashchange', move)
      removeEventListener('uit-render', update)
    }
  }, [])
  const [code, id] = path.slice(1).split('/')
  const course = Object.hasOwn(publication.courses, code) && publication.courses[code]
  const papers = library.papers.filter((p) => p.course === code && !p.hidden),
    resources = library.resources.filter((p) => p.course === code && !p.hidden)
  const paper = papers.find((p) => p.id === id),
    resource = resources.find((r) => r.id === id)
  useEffect(() => {
    if (course && !course.hidden) remember(code as CourseId, 'library/' + (id || ''))
  }, [code, course, id])
  const work = read()
  const history = Object.values(work.runs)
    .filter((r) => r.course === code && r.submitted)
    .sort((a, b) => b.start - a.start)
  return (
    <>
      <header className="mast">
        <div className="bar bounds">
          <a href="./" className="identity">
            <span className="emblem">
              <img width="100%" src={logo} alt="" />
            </span>
            {site.name}
          </a>
          <ModeButton />
        </div>
      </header>
      <main className="studio library">
        <div className="topbar">
          <a href="./">← Trang chủ</a>
          <b>{code}</b>
        </div>
        <Bulletin />
        {!course || course.hidden ? (
          <div className="box">Môn học chưa khả dụng.</div>
        ) : paper ? (
          <Sheet key={id} paper={paper} />
        ) : resource ? (
          <Reader key={id} item={resource} />
        ) : (
          <div className="stack">
            <div className="hero-admin">
              <StillLife />
              <div>
                <b>{code} · Thư viện</b>
                <h2>{course.name}</h2>
                <p>{course.desc}</p>
              </div>
            </div>
            {id && <div className="soft">Nội dung này không còn hiển thị.</div>}
            <section className="box">
              <h2>Đề thi</h2>
              {papers.length ? (
                papers.map((p) => {
                  const r = work.runs[p.id + '-' + p.revision]
                  return (
                    <div key={p.id} className="item">
                      <div className="grow">
                        <b>{p.title}</b>
                        <small>
                          {p.questions.length} câu · {p.minutes ? p.minutes + ' phút' : 'Không giới hạn'}
                        </small>
                      </div>
                      <a className="act" href={lesson(code, p.id)}>
                        {r ? (r.submitted ? 'Xem bài' : 'Tiếp tục') : 'Vào làm'}
                      </a>
                    </div>
                  )
                })
              ) : (
                <p>Chưa có đề bổ sung.</p>
              )}
            </section>
            <section className="box">
              <h2>Học liệu và thẻ nhớ</h2>
              {resources.length ? (
                resources.map((r) => (
                  <div className="item" key={r.id}>
                    <b className="grow">{r.title}</b>
                    <small>
                      {work.known[r.id] ? 'Đã thuộc' : r.kind === 'card' ? 'Thẻ nhớ' : 'Tài liệu'}
                    </small>
                    <a className="act" href={lesson(code, r.id)}>
                      Mở
                    </a>
                  </div>
                ))
              ) : (
                <p>Chưa có học liệu bổ sung.</p>
              )}
            </section>
            {history.length > 0 && (
              <section className="box">
                <h2>Lịch sử</h2>
                {history.map((r) => (
                  <div key={r.start} className="item">
                    <b className="grow">{r.title}</b>
                    <small>{new Date(r.submitted).toLocaleString('vi-VN')}</small>
                    <b>{Object.values(r.miss).filter((v) => !v).length} câu trắc nghiệm đúng</b>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
const root = createRoot(document.body)
flushSync(() => root.render(<App />))
connectCloud()
