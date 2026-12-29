import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Header } from './shared/Header'
import { Footer } from './shared/Footer'
import { Cover, Overview, type Row } from './shared/Overview'
import { Panel, Progress, Shortcut } from './shared/Panels'
import { StillLife } from './shared/Volume'
import { ThemeButton } from './shared/theme'
import { Icon, type SymbolName } from './shared/icons'
import { initializeHistory } from './shared/history'
import { connectCloud, courses, remember, store } from './shared/store'
import { norm } from './portal/model'
import { topics, brands, bank, studyKey, activities, type Learning } from './study/marketing'
import { Calculator } from './study/MarketingKpi'

const all = activities()
const count = (bag: object) => Object.keys(bag).length
const pad = (i: number) => String(i + 1).padStart(2, '0')
const initial: Learning = { known: {}, saved: {}, draft: {}, answers: {} }
let limited = false
try {
  Object.assign(initial, JSON.parse(store.getItem(studyKey) || '{}'))
} catch {
  limited = true
}
const nav: [string, SymbolName, string][] = [
  ['home', 'book', 'Chủ đề'],
  ['brands', 'layers', 'Thương hiệu'],
  ['quiz', 'mc', 'Tự kiểm tra'],
  ['kpi', 'calc', 'Tính KPI'],
  ['saved', 'save', 'Đã lưu'],
]
const route = () => location.hash.slice(1) || 'home'
const link = (path: string) => ({ href: '#' + path })
const pdf = 'https://courses.uit.edu.vn/mod/resource/view.php?id=28172'
const list = 'https://courses.uit.edu.vn/mod/page/view.php?id=28307'
function Sources() {
  return (
    <Panel title="Tài liệu trên Courses">
      <a className="mk-source" href={pdf} target="_blank" rel="noopener noreferrer">
        <Icon name="paper" />
        Bản in ôn cuối kỳ · PDF
        <Icon name="go" />
      </a>
      <a className="mk-source" href={list} target="_blank" rel="noopener noreferrer">
        <Icon name="layers" />
        Danh sách brand R11 &amp; R12
        <Icon name="go" />
      </a>
      <p className="mk-hint">
        Đăng nhập Courses UIT để xem tài liệu của giảng viên. Bài luyện và số liệu minh họa trên trang này do
        Ôn thi UIT biên soạn.
      </p>
    </Panel>
  )
}
function Sidebar({ db }: { db: Learning }) {
  return (
    <>
      <Progress
        n={count(db.known)}
        total={all.length}
        unit="Nội dung đã nắm"
        detail="Câu trả lời đúng"
        value={Object.values(db.answers).filter((a) => a === 0).length + ' / ' + bank.length}
      >
        <Shortcut
          label="Câu cần ôn lại"
          icon="wrong"
          color={4}
          action={link('wrong')}
          value={Object.values(db.answers).filter((x) => x !== 0).length}
        />
        <Shortcut label="Bài đã lưu" icon="save" color={3} action={link('saved')} value={count(db.saved)} />
      </Progress>
      <Panel title="Luyện vận dụng">
        <Shortcut
          label="Thương hiệu R11 & R12"
          icon="layers"
          color={1}
          action={link('brands')}
          value={brands.length}
        />
        <Shortcut label="Tự kiểm tra" icon="mc" color={2} action={link('quiz')} value={bank.length} />
        <Shortcut label="Máy tính KPI" icon="calc" color={0} action={link('kpi')} />
      </Panel>
      <Sources />
    </>
  )
}
function status(db: Learning, path: string): Row['kind'] {
  if (db.known[path]) return 'done'
  if (path.startsWith('topic/')) {
    const first = Number(path.split('/')[1]) * 3
    return [first, first + 1, first + 2].some((i) => db.answers[i] != null) ? 'active' : 'new'
  }
  return db.draft[path] ? 'active' : 'new'
}
const labels = { new: 'Chưa học', active: 'Đang học', done: 'Đã nắm' }
function Home({ db }: { db: Learning }) {
  const next = all.find((a) => status(db, a.path) === 'active') ?? all.find((a) => !db.known[a.path])
  const rows: Row[] = topics.map(([title, tags], i) => {
    const path = 'topic/' + i,
      kind = status(db, path)
    return {
      title: pad(i) + ' · ' + title,
      kind,
      status: labels[kind],
      label: kind === 'new' ? 'Bắt đầu' : kind === 'active' ? 'Tiếp tục' : 'Ôn lại',
      meta: [['book', tags]],
      action: link(path),
    }
  })
  return (
    <>
      <Cover
        code="EC204"
        name="R11 & R12 · Ôn thi cuối kỳ"
        title={courses.EC204.name}
        subtitle="6 chủ đề · 17 tình huống thương hiệu · 18 câu tự kiểm tra"
        actions={[
          [
            !next
              ? 'Ôn lại'
              : count(db.known) || count(db.draft) || count(db.answers)
                ? 'Học tiếp'
                : 'Bắt đầu ôn',
            'book',
            link(next?.path ?? 'topic/0'),
          ],
          ['Luyện tình huống', 'pen', link('brands')],
        ]}
        art={<StillLife course="EC204" />}
      />
      <Overview
        title="Chủ đề ôn tập"
        rows={rows}
        choices={[
          ['all', 'Tất cả trạng thái'],
          ['new', 'Chưa học'],
          ['active', 'Đang học'],
          ['done', 'Đã nắm'],
        ]}
      >
        <Sidebar db={db} />
      </Overview>
    </>
  )
}
function Heading({
  title,
  sub,
  actions,
  back = 'home',
  backText = 'Ôn cuối kỳ',
}: {
  title: string
  sub: string
  actions?: ReactNode
  back?: string
  backText?: string
}) {
  return (
    <div className="mk-heading">
      <a href={'#' + back}>
        <Icon name="prev" />
        {backText}
      </a>
      <div className="mk-title">
        <h1>{title}</h1>
        {actions}
      </div>
      <p>{sub}</p>
    </div>
  )
}
function Directory({
  db,
  saved,
  filters,
  setFilters,
}: {
  db: Learning
  saved: boolean
  filters: { text: string; mode: string }
  setFilters: (v: { text: string; mode: string }) => void
}) {
  const { text, mode } = filters
  const rows = all.filter(
    (item) =>
      (saved ? db.saved[item.path] : item.path.startsWith('brand/')) &&
      (mode === 'all' || status(db, item.path) === mode) &&
      norm(item.title + ' ' + item.tags).includes(norm(text)),
  )
  return (
    <>
      <Heading
        title={saved ? 'Bài đã lưu' : 'Thương hiệu R11 & R12'}
        sub={
          saved
            ? 'Các chủ đề và tình huống bạn đã đánh dấu.'
            : 'Chọn một thương hiệu để luyện phân tích khách hàng, đề xuất cách làm và đo hiệu quả.'
        }
      />
      <div className="mk-tools">
        <input
          aria-label="Tìm trong danh sách"
          type="search"
          placeholder={saved ? 'Tìm trong bài đã lưu' : 'Tìm thương hiệu…'}
          value={text}
          onChange={(e) => setFilters({ mode, text: e.target.value })}
        />
        <select
          className="u-select"
          aria-label="Trạng thái học"
          value={mode}
          onChange={(e) => setFilters({ text, mode: e.target.value })}
        >
          <option value="all">Tất cả trạng thái</option>
          {Object.entries(labels).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <section className="mk-directory" aria-label="Danh sách ôn tập">
        {rows.map(({ path, title, section, tags }) => {
          const i = Number(path.split('/')[1]),
            kind = status(db, path)
          return (
            <a key={path} href={'#' + path}>
              <span className="mk-number">{saved ? section : pad(i)}</span>
              <span>
                <strong>{title}</strong>
                <small>{tags}</small>
              </span>
              <span className={'mk-state ' + kind}>{labels[kind]}</span>
              <Icon name="go" />
            </a>
          )
        })}
        {!rows.length && (
          <p>
            {saved && !count(db.saved)
              ? 'Chọn “Lưu bài” trong một chủ đề hoặc tình huống để xem lại ở đây.'
              : 'Không tìm thấy bài phù hợp.'}{' '}
            <a href="#home">Về chủ đề</a>
          </p>
        )}
      </section>
    </>
  )
}
type Change = (field: keyof Learning, key: string | number, value: string | number | boolean | null) => void
type StudyProps = { db: Learning; change: Change }
const options = ['A', 'B', 'C', 'D']
// Keep answer IDs stable across devices and when the teacher edits a question.
const order = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0, 2, 0, 1, 3, 0, 2]
function Question({ i, db, change }: { i: number } & StudyProps) {
  const q = bank[i],
    answer = db.answers[i],
    answered = answer != null
  const choices = options.map((_, pos) => (pos + 4 - order[i]) % 4)
  return (
    <section className="mk-question" aria-label={'Câu ' + (i + 1)}>
      <small>
        Câu {pad(i)} · {topics[Math.floor(i / 3)][0]}
      </small>
      <h3>{q[0]}</h3>
      {choices.map((n, p) => (
        <button
          key={n}
          className={answered && n === 0 ? 'correct' : answer === n ? 'incorrect' : ''}
          aria-pressed={n === answer}
          disabled={answered}
          onClick={() => change('answers', i, n)}
        >
          <b>{options[p]}</b>
          {q[1 + n]}
        </button>
      ))}
      <div aria-live="polite">
        {answered && (
          <>
            <p>
              <b>{answer === 0 ? 'Chính xác.' : 'Đáp án đúng là ' + options[order[i]] + '.'}</b> {q[5]}
            </p>
            <button className="mk-repeat" onClick={() => change('answers', i, null)}>
              <Icon name="repeat" />
              Làm lại câu này
            </button>
          </>
        )}
      </div>
    </section>
  )
}
function Quiz({ wrong, db, change }: StudyProps & { wrong: boolean }) {
  // Freeze the review set for this visit so retrying a wrong answer doesn't remove it mid-question.
  const [items] = useState(() =>
    bank.map((_, i) => i).filter((i) => !wrong || (db.answers[i] != null && db.answers[i] !== 0)),
  )
  const [pos, select] = useState(() =>
    Math.max(
      0,
      items.findIndex((i) => db.answers[i] == null),
    ),
  )
  const i = items[pos]
  return (
    <>
      <Heading
        title={wrong ? 'Câu cần ôn lại' : 'Tự kiểm tra'}
        sub={
          items.length
            ? items.filter((n) => db.answers[n] === 0).length +
              ' / ' +
              items.length +
              ' câu đúng trong bộ này · Chọn một đáp án để xem giải thích.'
            : 'Bạn chưa có câu sai. Mở phần tự kiểm tra để luyện thêm.'
        }
      />
      {items.length ? (
        <div className="mk-quiz">
          <div>
            <Question i={i} db={db} change={change} />
            <div className="mk-pager">
              <button className="u-btn" disabled={pos === 0} onClick={() => select(pos - 1)}>
                Câu trước
              </button>
              {pos + 1 < items.length ? (
                <button className="u-btn primary" onClick={() => select(pos + 1)}>
                  Câu tiếp <Icon name="go" />
                </button>
              ) : (
                <a className="u-btn primary" href="#home">
                  Về chủ đề
                </a>
              )}
            </div>
          </div>
          <aside>
            <Panel title="Chọn câu">
              <div className="mk-picker">
                {items.map((n, j) => (
                  <button
                    key={n}
                    aria-current={j === pos ? 'step' : undefined}
                    aria-label={
                      'Câu ' +
                      (n + 1) +
                      (db.answers[n] == null ? '' : db.answers[n] === 0 ? ', đúng' : ', sai')
                    }
                    className={db.answers[n] == null ? '' : db.answers[n] === 0 ? 'correct' : 'incorrect'}
                    onClick={() => select(j)}
                  >
                    {pad(n)}
                  </button>
                ))}
              </div>
              <a className="mk-source" href={'#topic/' + Math.floor(i / 3)}>
                <Icon name="book" />
                Xem lại chủ đề
                <Icon name="go" />
              </a>
            </Panel>
          </aside>
        </div>
      ) : (
        <a className="u-btn primary" href="#quiz">
          Tự kiểm tra
        </a>
      )}
    </>
  )
}

const steps = ['Xác định vấn đề', 'Đề xuất cách làm', 'Đo lường và quyết định']
const related = [
  [2, 6, 16],
  [4, 8, 12],
  [1, 3, 11, 14],
  [8, 12, 15],
  [2, 13, 15],
  [5, 10, 14],
]
function Example({ text }: { text: string }) {
  return (
    <div className="mk-example">
      <h3>Ví dụ minh họa</h3>
      <p>{text}</p>
    </div>
  )
}
function Lesson({ path, db, change }: { path: string } & StudyProps) {
  const isTopic = path.startsWith('topic/'),
    i = Number(path.split('/')[1])
  const item = all.find((x) => x.path === path)!
  const collection = isTopic ? topics : brands
  const prefix = isTopic ? 'topic/' : 'brand/'
  const section = isTopic ? 'Chủ đề' : 'Tình huống'
  const back = isTopic ? 'home' : 'brands'
  const mark = (key: 'saved' | 'known') => change(key, path, db[key][path] ? null : true)
  const [title, ...fields] = collection[i]
  return (
    <>
      <Heading
        title={title}
        sub={section + ' ' + pad(i) + ' · ' + item.tags}
        back={back}
        backText={isTopic ? 'Chủ đề ôn tập' : 'Thương hiệu R11 & R12'}
        actions={
          <button className="uit-button" aria-pressed={!!db.saved[path]} onClick={() => mark('saved')}>
            <Icon name="save" />
            {db.saved[path] ? 'Đã lưu' : 'Lưu bài'}
          </button>
        }
      />
      <div className="mk-lesson">
        <article>
          {isTopic ? (
            <section className="mk-paper">
              <h2>Cách vận dụng</h2>
              <ol>
                {fields.slice(1, 4).map((s, j) => (
                  <li key={j}>{s}</li>
                ))}
              </ol>
              <Example text={fields[4]} />
              {i === 2 && (
                <a className="mk-source" href="#kpi">
                  <Icon name="calc" />
                  Thử tính CTR, CVR, CPA và ROAS
                  <Icon name="go" />
                </a>
              )}
            </section>
          ) : (
            <section className="mk-paper">
              <h2>Tình huống giả định</h2>
              <p>{fields[2]}</p>
              <label className="mk-answer" htmlFor="draft">
                Bài làm của bạn
              </label>
              <textarea
                id="draft"
                rows={7}
                value={db.draft[path] || ''}
                placeholder="Khách đang ở bước nào? Bạn đề xuất gì, vì sao và đo hiệu quả thế nào?"
                onChange={(e) => change('draft', path, e.target.value || null)}
              />
              <small className="mk-caption">
                {db.draft[path] && !limited ? 'Đã lưu nháp trên thiết bị. ' : ''}Tự viết trước, rồi đối chiếu
                từng ý bên dưới.
              </small>
              <details className="mk-solution">
                <summary>Gợi ý giải theo từng bước</summary>
                {fields.slice(3).map((text, j) => (
                  <div key={j}>
                    <h3>
                      {j + 1}. {steps[j]}
                    </h3>
                    <p>{text}</p>
                  </div>
                ))}
                <small className="mk-caption">
                  Đây là một hướng xử lý tình huống giả định. Bạn có thể chọn cách khác nếu giải thích được
                  giả định và tiêu chí đánh giá.
                </small>
              </details>
            </section>
          )}
          {isTopic && (
            <>
              <h2 className="mk-check">Tự kiểm tra</h2>
              {[0, 1, 2].map((j) => (
                <Question key={j} i={i * 3 + j} db={db} change={change} />
              ))}
            </>
          )}
          <div className="mk-pager">
            {i > 0 ? (
              <a className="u-btn" href={'#' + prefix + (i - 1)}>
                <Icon name="prev" />
                Trước
              </a>
            ) : (
              <span />
            )}
            <button className="u-btn primary" aria-pressed={!!db.known[path]} onClick={() => mark('known')}>
              <Icon name="check" />
              {db.known[path] ? 'Đã nắm' : 'Đánh dấu đã nắm'}
            </button>
            <a className="u-btn" href={i + 1 < collection.length ? '#' + prefix + (i + 1) : '#' + back}>
              {i + 1 < collection.length ? 'Tiếp' : 'Danh sách'}
              <Icon name="go" />
            </a>
          </div>
        </article>
        <aside>
          <Panel title={isTopic ? 'Tình huống liên quan' : 'Chủ đề ôn tập'}>
            {isTopic
              ? related[i].map((k) => (
                  <Shortcut key={k} label={brands[k][0]} icon="pen" color={0} action={link('brand/' + k)} />
                ))
              : topics.map(([s], j) => (
                  <Shortcut key={j} label={s} icon="book" color={j} action={link('topic/' + j)} />
                ))}
            {!isTopic && <Shortcut label="Máy tính KPI" icon="calc" color={0} action={link('kpi')} />}
          </Panel>
          <Sources />
        </aside>
      </div>
    </>
  )
}
const resetFilters = { mode: 'all', text: '' }
function App() {
  const [path, setPath] = useState(route)
  const [filters, setFilters] = useState(resetFilters)
  const [savedFilters, setSavedFilters] = useState(resetFilters)
  const [db, setData] = useState(initial)
  const [blocked, warn] = useState(limited)
  const active = path.startsWith('topic/')
    ? 'home'
    : path.startsWith('brand/')
      ? 'brands'
      : path === 'wrong'
        ? 'quiz'
        : path
  useEffect(() => {
    connectCloud()
    const update = () => setPath(route())
    const back = (e: PageTransitionEvent) => {
      if (e.persisted) location.reload()
    }
    window.addEventListener('hashchange', update)
    window.addEventListener('pageshow', back)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('pageshow', back)
    }
  }, [])
  useLayoutEffect(() => {
    remember('EC204', path)
    if (!history.state?.uitList) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])
  const change: Change = (field, key, value) => {
    const next = { ...db, [field]: { ...db[field] } }
    const group: Record<string, number | boolean | string> = next[field]
    if (value === null) delete group[key]
    else group[key] = value
    try {
      store.setItem(studyKey, JSON.stringify(next))
      limited = false
    } catch {
      limited = true
    }
    warn(limited)
    setData(next)
  }
  let main: ReactNode
  if (path === 'brands') main = <Directory db={db} saved={false} filters={filters} setFilters={setFilters} />
  else if (path === 'saved')
    main = <Directory db={db} saved filters={savedFilters} setFilters={setSavedFilters} />
  else if (path === 'quiz' || path === 'wrong')
    main = <Quiz db={db} change={change} wrong={path === 'wrong'} />
  else if (path === 'kpi')
    main = (
      <>
        <Heading
          title="Máy tính KPI"
          sub="Thay số để kiểm tra công thức. Mọi số liệu mặc định đều là ví dụ giả lập."
        />
        <Calculator />
      </>
    )
  else if (all.some((a) => a.path === path)) main = <Lesson path={path} db={db} change={change} />
  else main = <Home db={db} />
  return (
    <>
      <Header id="EC204">
        <nav className="uit-nav" aria-label="Ôn tập Marketing điện tử">
          {nav.map(([k, icon, label]) => (
            <a
              href={'#' + k}
              key={k}
              className={active === k ? 'current' : ''}
              aria-current={active === k ? 'page' : undefined}
            >
              <Icon name={icon} />
              {label}
            </a>
          ))}
        </nav>
        <ThemeButton />
      </Header>
      <main key={path}>
        {blocked && (
          <p role="alert">Không lưu được trên máy này. Hãy sao chép bài viết trước khi rời trang.</p>
        )}
        {main}
      </main>
      <Footer />
    </>
  )
}
initializeHistory('EC204')
createRoot(document.getElementById('root')!).render(<App />)
