import { entries } from './portal/native'
import { library } from './portal/public'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { crmExam, Button, Icon } from './exams/CrmExam'
import { range, pad, shuffled, showDialog, useRefresh } from './exams/shared'
import { boot, screen, renderInto, notifier } from './courses/boot'
import { Crm } from './courses/Crm'
import { StillLife } from './shared/Volume'
import { courseHistory } from './shared/history'
import { store, connectCloud, remember as record } from './shared/store'
import { flip, theme, ModeButton } from './shared/theme'
import current from './content/ec213.json'
import { archive, split } from './exams/CrmExam'
import { Guide, Sources } from './study/CrmGuide'
import './study/crm.css'
entries('EC213', current, library.edits)
const content = archive ? (await import('./content/ec213-archive.json')).default : current
document.body.classList.toggle('crm75', !archive)

const { bank, topics, sources, codes, calculations, formulas: formulaList, sets, cases, cards } = content
type Props = Parameters<typeof crmExam>[0]
type Mode = 'pairs' | 'situations'
type Db = Props['db'] & { dark: boolean; known: number[] } & Partial<
    Record<Mode, Record<number, number>>
  >
const db: Db = { done: [], active: {}, saved: [], errors: [], known: [], dark: false }
const key = archive ? 'ec213.crm.study.1' : 'ec213.crm.final.75.v1'
let volatile = false,
  page = 0,
  filter = 'all',
  cur: ReturnType<Props['current']>['cur'] = null,
  review = false,
  idx = 0
try {
  Object.assign(db, JSON.parse(store.getItem(key) || '{}'))
} catch {
  volatile = true
}
boot('EC213')
const D = document.querySelector<HTMLDialogElement>('#dlg')!
D.onclick = (e) => {
  if (e.target === D) D.close()
}
const toast = notifier('#toast', 2900)
function save() {
  try {
    store.setItem(key, JSON.stringify(db))
  } catch {
    volatile = true
    toast('Không thể lưu lâu dài. Hãy giữ trang này mở.')
  }
}
const chapterName = (i: number) =>
  !archive && i === 7 ? 'Tự luận 2' : i === 15 ? 'Bổ sung' : 'Chương ' + pad(i)
const nameOf = (i: number) => 'Đề ' + pad(i + 1) + ' · ' + codes[i]
const fmt = (n: number) => Number(n.toFixed(2)).toLocaleString('vi-VN')
const menu = ['paper', 'book', 'cards', 'history'] as const
function view(content: ReactNode, top = true) {
  theme(db.dark)
  renderInto(
    '#header',
    <>
      <nav className="uit-nav" aria-label="Ôn thi CRM">
        {['Đề thi thử', 'Ôn theo chương', 'Flashcard', 'Lịch sử'].map((x, i) => (
          <button
            key={i}
            className={'navbtn ' + (page === i ? 'on' : '')}
            aria-current={page === i ? 'page' : undefined}
            onClick={() => navTo(i)}
          >
            <Icon name={menu[i]} />
            {x}
          </button>
        ))}
      </nav>
      <div className="tools">
        <button onClick={formulas} aria-label="Công thức">
          <Icon name="calc" />
          <span>Công thức</span>
        </button>
        <b />
        <ModeButton
          toggle={() => {
            db.dark = flip()
            save()
          }}
        />
      </div>
    </>,
  )
  screen(
    <>
      {volatile && (
        <p className="notice">
          Trình duyệt không cho lưu lâu dài. Dữ liệu chỉ được giữ khi trang còn mở.
        </p>
      )}
      {content}
      <footer>
        <a className="blue" href={archive ? 'ec213.html' : 'ec213.html?archive=1#history'}>
          {archive ? 'Về CRM 75 phút' : 'Bài làm và lịch sử CRM bản cũ'}
        </a>
        <br />
        <button onClick={sourcesInfo}>
          <Icon name="info" /> Tài liệu tham khảo và cách tính điểm
        </button>
      </footer>
    </>,
  )
  if (top) scrollTo(0, 0)
}
function navTo(i: number) {
  D.close()
  cur = null
  review = false
  page = i
  ;[home, chapters, flash, historyView][i]()
}
function modal(title: string, body: ReactNode) {
  showDialog(
    D,
    <div className="modal">
      <div className="between">
        <h2 id="dialogTitle">{title}</h2>
        <button className="icon" aria-label="Đóng" onClick={() => D.close()}>
          <Icon name="x" />
        </button>
      </div>
      <div className="body">{body}</div>
    </div>,
  )
}
function formulas() {
  modal(
    'Sổ tay công thức',
    <>
      <p className="muted">Nhân tỷ lệ với 100 khi viết dưới dạng phần trăm. NPS báo theo điểm.</p>
      <br />
      {formulaList.map(([k, v]) => (
        <div className="formula" key={k}>
          <b>{k}</b>
          <span>{v}</span>
        </div>
      ))}
    </>,
  )
}
function guide(note: boolean) {
  D.close()
  cur = null
  review = false
  page = -1
  rememberCrm(note ? 'note' : 'license')
  view(<Guide note={note} home={() => navTo(0)} start={() => practice('tl', 7)} info={sourcesInfo} />)
}
function sourcesInfo() {
  if (!archive) return modal('Phạm vi và cách tính điểm', <Sources />)
  modal(
    'Tài liệu và cách chấm',
    <>
      <p>
        Đề luyện tự soạn cho EC213. Phạm vi dựa trên 14 chương slide, giáo trình{' '}
        <i>Customer Relationship Management</i> (Prior, Buttle và Maklan, ấn bản 5), phần SRM bổ sung và
        hai bản xem trước trên Studocu.
      </p>
      <p>
        <a className="blue" target="_blank" rel="noopener noreferrer" href={sources[0]}>
          Tổng hợp ôn thi Cuối kỳ CRM ↗
        </a>
        <br />
        <a className="blue" target="_blank" rel="noopener noreferrer" href={sources[1]}>
          Ôn thi CRM Cuối kỳ ↗
        </a>
      </p>
      <hr />
      <p>
        Quy ước luyện tập, không phải thang điểm chính thức. Mỗi câu trắc nghiệm đúng được 0,2 điểm. Mỗi
        câu tự luận có 4 ý tham khảo, mỗi ý đạt được 0,25 điểm. Thời gian mặc định 60 phút, có thể đổi
        trước khi thi.
      </p>
      <p>
        Tiến độ tính trên 6 đề cố định đã nộp. Điểm trung bình tính các lần thi đã tự chấm xong, kể cả đề
        ngẫu nhiên. Lịch sử được lưu trên máy và đồng bộ khi bạn đăng nhập Google. Đồng hồ thi vẫn chạy
        khi rời bài.
      </p>
    </>,
  )
}
function home() {
  rememberCrm('home')
  const exams = db.done.filter((s) => s.exam),
    graded = exams.filter(complete)
  view(
    <Crm
      art={<StillLife course="EC213" />}
      archive={archive}
      guide={guide}
      {...{
        count: new Set(exams.filter((s) => s.code != null && s.code >= 0).map((s) => s.code)).size,
        avg: graded.length ? fmt(graded.reduce((v, s) => v + score(s), 0) / graded.length) : '—',
        saved: db.saved.length,
        errors: db.errors.length,
        calculations: calculations.length,
        papers: codes.map((_, i) => {
          const active = db.active['exam' + i],
            done = db.done.find((s) => s.code === i && s.exam)
          return {
            name: nameOf(i),
            minutes: active ? active.minutes : archive ? 60 : 75,
            kind: active ? ('active' as const) : done ? ('done' as const) : ('new' as const),
            badge: active
              ? 'Đang làm'
              : done
                ? complete(done)
                  ? fmt(score(done)) + ' / 10'
                  : 'Đã nộp'
                : 'Chưa làm',
          }
        }),
        drafts: Object.values(db.active).map((s) => ({
          title: s.title,
          open: () => resume(safeCrmKey(s.key)),
        })),
        filter,
        change: (value: string) => {
          filter = value
        },
        prepare,
        quick,
        practice,
        extra,
        flashcards: () => navTo(2),
      }}
    />,
  )
}
const totals = topics.map((_, i) =>
  [bank.slice(0, split), bank.slice(split)].map((list) => list.filter((q) => +q[0] === i + 1).length),
)
function chapters() {
  rememberCrm('chapters')
  view(
    <>
      <div className="between page wrapline">
        <div>
          <h1>Ôn theo chương</h1>
          <p className="muted">
            {archive
              ? '14 chương CRM và chuyên đề nhà cung cấp. Chọn một mục để xem tóm tắt hoặc luyện câu hỏi.'
              : 'Trắc nghiệm chương 1–6. Tự luận 1 tập trung chương 3–4. Tự luận 2 có chuyên đề riêng về lựa chọn CRM.'}
          </p>
        </div>
        <Button run={formulas} icon="calc">
          Sổ tay công thức
        </Button>
      </div>
      <section className="topics">
        {topics.map((x, j) => {
          const i = j + 1,
            [m, e] = totals[j]
          return (
            <article className="panel" key={i}>
              <button className="topicHead" onClick={() => topic(i)}>
                <div>
                  <small>{chapterName(i)}</small>
                  <h3>{x}</h3>
                  <div className="meta">
                    {m > 0 && (
                      <span>
                        <Icon name="mc" />
                        {m} trắc nghiệm
                      </span>
                    )}
                    {e > 0 && (
                      <span>
                        <Icon name="pen" />
                        {e} tự luận
                      </span>
                    )}
                  </div>
                </div>
                <Icon name="go" />
              </button>
            </article>
          )
        })}
      </section>
    </>,
  )
}
function topic(t: number) {
  rememberCrm('topic/' + t)
  const [m, e] = totals[t - 1]
  view(
    <div className="slim">
      <button className="muted" onClick={chapters}>
        <Icon name="prev" />
        Các chương
      </button>
      <div className="page topgap">
        <span className="blue">{chapterName(t)}</span>
        <h1>{topics[t - 1]}</h1>
      </div>
      <div className="panel">
        {cards
          .filter((r) => r[0] === t)
          .map((r) => (
            <details key={r[1]} open>
              <summary>{r[1]}</summary>
              <p>{r[2]}</p>
            </details>
          ))}
        <div className="actions">
          {!archive && t === 7 ? (
            <Button run={() => guide(false)} css="primary" icon="layers">
              Bảng so sánh
            </Button>
          ) : (
            <Button run={() => practice('ch', t)} css="primary" icon="mc">
              Luyện {m} câu trắc nghiệm
            </Button>
          )}
          {e > 0 && (
            <Button run={() => practice('tl', t)} icon="pen">
              Luyện tự luận
            </Button>
          )}
          <Button run={() => flash(t)} icon="cards">
            Học thẻ
          </Button>
        </div>
      </div>
    </div>,
  )
}
function flash(t = 0, id?: number) {
  page = 2
  const deck = range(cards.length).filter((i) => !t || cards[i][0] === t)
  view(<Cards initial={deck} topicNo={t} start={id == null ? 0 : deck.indexOf(id)} />)
}
function Cards({ initial, topicNo, start }: { initial: number[]; topicNo: number; start: number }) {
  const [deck, setDeck] = useState(initial),
    [pos, setPos] = useState(start),
    [back, setBack] = useState(false)
  const id = deck[pos],
    c = cards[id],
    known = db.known.includes(id),
    refresh = useRefresh()
  function move(n: number) {
    setPos((p) => (p + n + deck.length) % deck.length)
    setBack(false)
  }
  useEffect(() => rememberCrm('card/' + id + '/' + topicNo), [id, topicNo])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        document.querySelector('dialog[open],.uit-pick[open]') ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        (e.target instanceof Element && e.target.matches('textarea,input,select'))
      )
        return
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })
  function toggle() {
    if (known) db.known = db.known.filter((x) => x !== id)
    else db.known.push(id)
    save()
    refresh()
  }
  return (
    <div className="slim">
      <div className="page between wrapline">
        <div>
          <h1>Thẻ ghi nhớ</h1>
          <p className="muted">
            Đã thuộc {db.known.length} / {cards.length} thẻ
          </p>
        </div>
        <select aria-label="Chọn chương" value={topicNo} onChange={(e) => flash(+e.target.value)}>
          <option value="0">Tất cả chương</option>
          {topics.map((x, i) => (
            <option key={i} value={i + 1}>
              {chapterName(i + 1)} · {x}
            </option>
          ))}
        </select>
      </div>
      <div className="between">
        <b>
          Thẻ {pos + 1} / {deck.length}
        </b>
        <button
          className="blue"
          onClick={() => {
            setDeck(shuffled(deck))
            setPos(0)
            setBack(false)
          }}
        >
          <Icon name="shuffle" /> Trộn thẻ
        </button>
      </div>
      <button className="panel card" onClick={() => setBack(!back)}>
        <span className="blue">{topics[+c[0] - 1]}</span>
        <strong className={back ? 'back' : ''}>{c[back ? 2 : 1]}</strong>
        <span className="muted flexlabel">
          <Icon name="repeat" />
          Chạm để xem {back ? 'câu hỏi' : 'đáp án'}
        </span>
      </button>
      <div className="between">
        <Button run={() => move(-1)} icon="prev">
          Trước
        </Button>
        <Button run={toggle} css={known ? 'green' : 'primary'} icon="check">
          {known ? 'Đã thuộc' : 'Đánh dấu thuộc'}
        </Button>
        <Button run={() => move(1)}>
          Sau
          <Icon name="go" />
        </Button>
      </div>
    </div>
  )
}
function extra(mode: string, round = 0) {
  if (mode !== 'pairs' && mode !== 'situations') return
  cur = null
  review = false
  page = -1
  rememberCrm(mode + '/' + round)
  view(<Extra mode={mode} round={round} />)
}
function Extra({ mode, round }: { mode: Mode; round: number }) {
  const match = mode === 'pairs',
    pool = match ? sets : cases,
    results = db[mode] || {}
  const [left, pick] = useState<number | null>(null),
    [solved, solve] = useState<number[]>([]),
    [order, reorder] = useState(() => shuffled(range(5))),
    [attempts, attempt] = useState(0),
    [answers, respond] = useState<(boolean | undefined)[]>([])
  const terms = sets[round]?.slice(1) as string[][]
  const scenario = cases[round] as [string, string, [string, boolean, string][]]
  const ended = match
    ? solved.length === terms.length
    : answers.filter((v) => v !== undefined).length === 4
  function finish(n: number) {
    results[round] = results[round] === undefined ? n : (match ? Math.min : Math.max)(n, results[round])
    db[mode] = results
    save()
  }
  function pickDef(i: number) {
    if (left == null) return toast('Chọn thuật ngữ bên trái trước.')
    attempt(attempts + 1)
    if (i !== left) return toast('Chưa khớp. Hãy chọn nghĩa khác.')
    const next = [...order],
      j = next.indexOf(i)
    ;[next[i], next[j]] = [next[j], next[i]]
    reorder(next)
    solve([...solved, i])
    pick(null)
    if (solved.length + 1 === terms.length) finish(attempts + 1)
  }
  const correct = (a: (boolean | undefined)[]) => a.filter((v, i) => v === scenario[2][i][1]).length
  function answer(i: number, k: boolean) {
    const a = [...answers]
    a[i] = k
    respond(a)
    if (a.filter((v) => v !== undefined).length === 4) finish(correct(a))
  }
  function cell(i: number, isLeft: boolean) {
    const ok = solved.includes(i)
    return (
      <button
        className={'pair ' + (isLeft && left === i ? 'pick ' : '') + (ok ? 'valid' : '')}
        onClick={() => (isLeft ? pick(left === i ? null : i) : pickDef(i))}
        disabled={ok}
      >
        {ok && <Icon name="check" />}
        {terms[i][isLeft ? 0 : 1]}
      </button>
    )
  }
  return (
    <div className="slim">
      <button className="muted" onClick={() => navTo(0)}>
        <Icon name="prev" />
        Trang chủ
      </button>
      <div className="page topgap">
        <h1>{match ? 'Ghép thuật ngữ' : 'Tình huống đúng / sai'}</h1>
        <div className="between topgap wrapline">
          <select aria-label="Chọn bài" value={round} onChange={(e) => extra(mode, +e.target.value)}>
            {pool.map((item, i) => (
              <option value={i} key={i}>
                {i + 1}. {String(item[0])} {results[i] !== undefined ? '✓' : ''}
              </option>
            ))}
          </select>
          <span className="muted">
            Đã xong {Object.keys(results).length}/{pool.length} bài
          </span>
        </div>
      </div>
      <section className="panel">
        {match ? (
          <>
            <p className="muted">Chọn thuật ngữ bên trái, sau đó chọn nghĩa tương ứng bên phải.</p>
            <div className="between topgap">
              <b className="blue">Đã ghép {solved.length}/5</b>
              <span>Số lần thử · {attempts}</span>
            </div>
            <div className="pairGrid topgap">
              {terms.map((_, i) => (
                <Fragment key={i}>
                  {cell(i, true)}
                  {cell(order[i], false)}
                </Fragment>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="notice">{scenario[1]}</div>
            {scenario[2].map(([q, v, why], i) => (
              <Fragment key={i}>
                <div className="topgap">
                  <b>
                    {i + 1}. {q}
                  </b>
                  <div className="flex topgap">
                    {[true, false].map((k) => (
                      <button
                        key={String(k)}
                        className={'btn ' + (answers[i] === k ? (v === k ? 'green' : 'red') : '')}
                        onClick={() => answer(i, k)}
                        disabled={answers[i] !== undefined}
                      >
                        {answers[i] === k && <Icon name={k === v ? 'check' : 'x'} />}
                        {k ? 'Đúng' : 'Sai'}
                      </button>
                    ))}
                  </div>
                  {answers[i] !== undefined && (
                    <p className="topgap">
                      <b className={v === answers[i] ? 'green' : 'red'}>
                        {v === answers[i] ? 'Chính xác.' : 'Chưa đúng.'}
                      </b>{' '}
                      {why}
                    </p>
                  )}
                </div>
                {i < 3 && <hr />}
              </Fragment>
            ))}
          </>
        )}
        {ended && (
          <div className="explain">
            <b className="green">
              {match
                ? 'Đã ghép đúng 5 cặp sau ' + attempts + ' lần thử.'
                : 'Bạn trả lời đúng ' + correct(answers) + '/4 nhận định.'}
            </b>{' '}
            Tốt nhất · {results[round]}
            {match ? ' lần thử' : '/4'}
          </div>
        )}
        <div className="between actions">
          <Button run={() => extra(mode, round)} icon="repeat">
            Làm lại
          </Button>
          <Button run={() => extra(mode, (round + 1) % pool.length)} css="primary">
            Bài tiếp
            <Icon name="go" />
          </Button>
        </div>
      </section>
    </div>
  )
}
const { quick, prepare, practice, complete, score, start, resume, reviewAt, result, historyView, tick } =
  crmExam({
    db,
    bank,
    topics,
    calculations,
    signed: !!store.uid,
    dialog: D,
    chapterName,
    nameOf,
    save,
    toast,
    navTo,
    home,
    view,
    remember: (path) => rememberCrm(path),
    current: () => ({ cur, idx, page, review }),
    setCurrent: (session, position, checking, tab) => {
      cur = session
      idx = position
      review = checking
      page = tab
    },
  })
function safeCrmKey(value: string) {
  return /^(?:exam(?:-1|[0-5])|(?:q|ch|tl|calc|fast|saved|essay|errors)\d{1,3})$/.test(value)
    ? value
    : ''
}
const id = 'EC213'
const remember = (path: string) => record(id, archive ? 'archive/' + path : path)
const path = () => location.hash.slice(1)
const route = () => path().split('/')
const valid = (n: number, max: number) => Number.isInteger(n) && n >= 0 && n < max

const navigation = courseHistory(remember, (p) => {
  const [kind, id, question] = p.split('/')
  if (kind === 'result') return 'result/' + id + (question === undefined ? '' : '/review')
  return ['card', 'pairs', 'situations'].includes(kind) ? kind : p
})
const rememberCrm = (next: string) => {
  // Finishing replaces the running test. Back cannot reopen a submitted attempt.
  const finished = next.startsWith('result/') && path().startsWith('resume/')
  navigation.record(next, finished)
}
// An incoming link can arrive before the first cloud snapshot. Preserve its
// destination so the refresh after sync opens the requested attempt.
function waitingForAttempt() {
  page = 3
  historyView(!!store.uid)
}
function openRoute() {
  D.close()
  cur = null
  review = false
  const [view, arg, detail] = route()
  const i = /^\d+$/.test(arg) ? Number(arg) : -1
  tick()
  if (view === 'chapters') return navTo(1)
  if (view === 'topic' && valid(i - 1, topics.length)) {
    page = 1
    return topic(i)
  }
  if (!archive && (view === 'note' || view === 'license')) return guide(view === 'note')
  if (view === 'history') return navTo(3)
  if (view === 'card' && valid(i, cards.length)) {
    page = 2
    return flash(+detail === cards[i][0] ? +detail : 0, i)
  }
  if (view === 'flash') return navTo(2)
  if (view === 'result') {
    const s = db.done.find((x) => x.start === i)
    if (!s) return waitingForAttempt()
    result(s)
    if (valid(+detail, s.ids.length)) reviewAt(+detail)
    return
  }
  if (view === 'resume' && safeCrmKey(arg)) {
    if (!archive && !db.active[arg] && !db.done.some((v) => v.key === arg)) {
      try {
        if (JSON.parse(store.getItem('ec213.crm.study.1') || '{}').active?.[arg]) {
          location.replace('ec213.html?archive=1#resume/' + arg)
          return
        }
      } catch {}
    }
    if (db.active[arg]) return resume(arg)
    if (/^q\d+$/.test(arg)) return question(Number(arg.slice(1)))
    const s = db.done.find((x) => x.key === arg)
    return s ? result(s) : waitingForAttempt()
  }
  if (view === 'q' && valid(i, bank.length)) return question(i)
  if (view === 'pairs' && valid(i, sets.length)) return extra(view, i)
  if (view === 'situations' && valid(i, cases.length)) return extra(view, i)
  navTo(0)
  if (view === 'exam' && valid(i, codes.length)) prepare(i)
  if (view === 'formulas') formulas()
}
function question(i: number) {
  if (!valid(i, bank.length)) return navTo(0)
  const key = 'q' + i
  if (db.active[key]) return resume(key)
  start(key, chapterName(+bank[i][0]) + ' · ' + topics[+bank[i][0] - 1], [i])
}
navigation.start(openRoute)

addEventListener('pageshow', (e) => {
  if (e.persisted) remember(path())
})
connectCloud()
