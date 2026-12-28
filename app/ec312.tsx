import { entries } from './portal/native'
import { library } from './portal/public'
import { DiagramIcon as I, sketches } from './study/DesignArt'
import { type ReactNode } from 'react'
import { designExam } from './exams/DesignExam'
import type { Stroke } from './exams/Board'
import { pad, showDialog, useRefresh } from './exams/shared'
import { boot, screen, renderInto } from './courses/boot'
import { Design } from './courses/Design'
import { StillLife } from './shared/Volume'
import { store, remember, connectCloud } from './shared/store'
import { ModeButton, theme, flip } from './shared/theme'
import { Icon } from './shared/icons'
import content from './content/ec312.json'

entries('EC312', content, library.edits)
const { images, types, en, icons, checks, essayEn, refNames, sources, aid, hints } = content
type Props = Parameters<typeof designExam>[0]
type Question = Props['questions'][number]
const cases = content.cases as Props['cases'] & typeof content.cases
const questions: Question[] = content.questions
const bank = questions.filter((q) => q.id.startsWith('b'))
const getQ = (id: string) => questions.find((q) => q.id === id)
const examQ = (i: number, t: number) => getQ(t === 4 ? 'b' + i : 'p' + i + '-' + t)!
const fmt = (i: number) => pad(i + 1)
const key = 'ec312.r12.final.3'
const db: Props['db'] & { dark?: boolean } = { marks: {}, done: {}, draft: {}, exam: {} }
let memory = false,
  toastid: number,
  route: string[] = [],
  filter = 'all',
  term = '',
  topic = 'all',
  from = 'home'
history.scrollRestoration = 'manual'
try {
  Object.assign(db, JSON.parse(store.getItem(key) || '{}'))
} catch {
  memory = true
}
boot('EC312')
const modal = document.querySelector<HTMLDialogElement>('#modal')!
function toast(s: string) {
  const el = document.querySelector('#toast')!
  el.textContent = s
  el.classList.add('show')
  clearTimeout(toastid)
  toastid = window.setTimeout(() => el.classList.remove('show'), 2800)
}
function save() {
  try {
    store.setItem(key, JSON.stringify(db))
  } catch {
    memory = true
    toast('Chỉ lưu trong phiên này. Hãy ghi bài ra giấy.')
  }
}
const boards: Record<string, Stroke[]> = {}
function boardData(id: string) {
  if (boards[id]) return boards[id]
  try {
    return (boards[id] = JSON.parse(store.getItem(key + '.' + id) || '[]') || [])
  } catch {
    return (boards[id] = [])
  }
}
function eraseBoard(id: string) {
  boards[id] = []
  try {
    store.removeItem(key + '.' + id)
  } catch {}
}
const go = (s: string) => {
  if (location.hash === '#' + s) render()
  else location.hash = s
}
const pagesNav = ['home', 'learn', 'aid', 'refs']
const symbols = ['paper', 'layers', 'book', 'cards'] as const
function header() {
  theme(db.dark)
  const active = ['paper', 'run', 'review'].includes(route[0])
    ? 0
    : route[0] === 'study'
      ? 1
      : pagesNav.indexOf(route[0])
  renderInto(
    '#course-tools',
    <>
      <nav className="uit-nav" aria-label="Ôn thi Thiết kế hệ thống TMĐT">
        {['Bộ đề thi', 'Luyện theo dạng', 'Sổ tay 4 mặt', 'Tài liệu'].map((n, i) => (
          <a key={i} className={active === i ? 'active' : ''} href={'#' + pagesNav[i]}>
            <Icon name={symbols[i]} />
            {n}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button data-act="go:saved" onClick={() => go('saved')} className="saved">
          <I name="bookmark" size={18} filled={route[0] === 'saved'} /> Đã lưu{' '}
          <span className="count">{Object.keys(db.marks).length}</span>
        </button>
        <ModeButton
          toggle={() => {
            db.dark = flip()
            save()
          }}
        />
      </div>
    </>,
  )
}
function show(node: ReactNode) {
  screen(
    <>
      {node}
      <footer className="basefoot">
        EC312.R12 · Thiết kế hệ thống thương mại điện tử{' '}
        <span>{memory ? 'Chưa lưu được tiến độ' : 'Tiến độ được lưu tự động'}</span>
      </footer>
    </>,
  )
}
function diagram(q: Question) {
  if (!q.img || q.img === 'mvc') return <img alt={q.topic} src={'assets/diagrams/' + q.id + '.svg'} />
  const url = images[q.img as keyof typeof images]
  return ['bt5_2', 'bt5_3'].includes(q.img) ? (
    <svg viewBox="0 0 1000 700" role="img" aria-label={q.topic}>
      <image width="700" height="1000" href={url} transform="translate(0 700) rotate(-90)" />
    </svg>
  ) : (
    <img src={url} alt={q.topic} />
  )
}
const paperUI = designExam({
  db,
  cases,
  bank,
  types,
  icons,
  checks,
  essayEn,
  questions,
  examQ,
  boardData,
  eraseBoard,
  show,
  diagram,
  sref: (i) => hints[i].sref,
  relText: (c) => hints[cases.indexOf(c)].relText,
  classLinks: (c) => hints[cases.indexOf(c)].classLinks,
  tips: (i, t) => hints[i].tips[t],
  practice: (i, t) => {
    topic = String(t)
    term = ''
    go('study/' + examQ(i, t).id)
  },
  modal,
  key,
  save,
  go,
  route: () => route,
  header,
  memory: () => memory,
  pool,
  printPage,
  toast,
  render,
})
const { grade, QuestionText } = paperUI
function toggle(key: string) {
  if (db.marks[key]) delete db.marks[key]
  else db.marks[key] = 1
  save()
  header()
  if (route[0] === 'saved') show(<Saved />)
  return !!db.marks[key]
}
function action(s: string) {
  const [name, v] = s.split(':')
  if (name === 'go') go(v)
  if (name === 'randomExam') go('paper/' + Math.floor(Math.random() * cases.length))
  if (name === 'topic') {
    topic = v
    term = ''
    go('learn')
  }
  if (name === 'structure') structure()
}
function Papers({ savedOnly = false }: { savedOnly?: boolean }) {
  const next = cases.findIndex((_, i) => db.exam[i] && !db.exam[i].closed)
  const start =
    next < 0
      ? Math.max(
          0,
          cases.findIndex((_, i) => !db.exam[i]),
        )
      : next
  return (
    <Design
      art={<StillLife course="EC312" />}
      run={action}
      savedOnly={savedOnly}
      papers={cases.map((c, i) => {
        const exam = db.exam[i]
        return {
          title: 'Đề ' + fmt(i) + ' · ' + c.title,
          theme: c.theme,
          topic: bank[i].topic,
          marked: !!db.marks['e' + i],
          kind: !exam ? 'new' : !exam.closed ? 'active' : 'done',
          status: !exam
            ? 'Chưa làm'
            : !exam.closed
              ? 'Đang làm'
              : exam.scored
                ? grade(exam).toLocaleString('vi') + ' / 10'
                : 'Chờ tự chấm',
        }
      })}
      start={start}
      action={(next < 0 ? 'Bắt đầu đề ' : 'Tiếp tục đề ') + fmt(start)}
      taken={Object.values(db.exam).filter((e) => e.scored).length}
      mastered={Object.values(db.done).filter((v) => v === 1).length}
      again={Object.values(db.done).filter((v) => v === 2).length}
      total={questions.length}
      marks={Object.keys(db.marks).length}
      topics={types
        .slice(0, 5)
        .map((label, i) => ({ label, count: questions.filter((q) => q.t === i).length }))}
      filter={filter}
      change={(v) => {
        filter = v
      }}
      toggle={(i) => toggle('e' + i)}
    />
  )
}
function Title({
  name,
  description,
  children,
}: {
  name: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="title">
      <div>
        <h1>{name}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}
function Empty({ text }: { text: string }) {
  return (
    <div className="panel empty">
      <I name="book" size={32} />
      <h3>{text}</h3>
      <button className="btn outline" data-act="topic:all" onClick={() => action('topic:all')}>
        Xem mọi bài
      </button>
    </div>
  )
}
function Row({ q }: { q: Question }) {
  const active = !!db.marks[q.id],
    label = active ? 'Bỏ lưu' : 'Lưu lại',
    status = db.done[q.id],
    refresh = useRefresh()
  function mark() {
    toast(toggle(q.id) ? 'Đã lưu để ôn lại' : 'Đã bỏ lưu')
    refresh()
  }
  return (
    <div className="qrow">
      <a href={'#study/' + q.id}>
        <span className={'badge c' + (q.t % 6)}>
          <I name={icons[q.t]} size={23} />
        </span>
        <div>
          <small>
            {types[q.t]} &nbsp;·&nbsp;{' '}
            {q.img ? q.ref : q.i !== undefined ? 'Đề ' + fmt(q.i) : q.ref.split(' · ')[0]}
          </small>
          <strong>{q.topic}</strong>
          {!!status && (
            <span className={'pill ' + (status === 1 ? 'ok' : 'warm')}>
              {status === 1 ? 'Đã nắm' : 'Ôn lại'}
            </span>
          )}
        </div>
      </a>
      <button
        data-act={'mark:' + q.id}
        onClick={mark}
        className={'ib' + (active ? ' on' : '')}
        aria-label={label}
        title={label}
      >
        <I name="bookmark" filled={active} />
      </button>
      <I name="next" size={18} />
    </div>
  )
}
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .toLowerCase()
const search = questions.map((q) =>
  fold([q.topic, q.q, q.ref, q.a, q.note, q.i !== undefined ? cases[q.i].story : ''].join(' ')),
)
function pool() {
  const needle = fold(term.trim())
  return questions.filter(
    (q, i) =>
      (topic === 'all' ||
        String(q.t) === topic ||
        (topic === 'again' && db.done[q.id] === 2) ||
        (topic === 'mine' && q.img && q.img !== 'mvc')) &&
      search[i].includes(needle),
  )
}
function Learn() {
  const refresh = useRefresh(),
    list = pool()
  function random() {
    if (list.length) go('study/' + list[Math.floor(Math.random() * list.length)].id)
    else toast('Không có bài trong bộ lọc hiện tại.')
  }
  const groups = [
    ['all', 'Tất cả', 'book'],
    ['mine', 'Bài làm của tôi', 'folder'],
    ...types.map((n, i) => ['' + i, n, icons[i]]),
    ['again', 'Cần ôn lại', 'repeat'],
  ]
  return (
    <>
      <Title
        name="Luyện theo dạng"
        description={
          questions.length +
          ' bài độc lập, gồm cả câu trong bộ đề. Mở từng bài để tự làm rồi xem lời giải.'
        }
      >
        <button data-act="random" className="btn" onClick={random}>
          <I name="shuffle" /> Chọn ngẫu nhiên
        </button>
      </Title>
      <div className="learnlayout">
        <aside className="panel categories">
          {groups.map(([k, n, ic]) => (
            <button
              key={k}
              className={'cat' + (k === topic ? ' active' : '')}
              data-act={'topic:' + k}
              onClick={() => action('topic:' + k)}
            >
              <I name={ic} size={17} />
              {n}
            </button>
          ))}
        </aside>
        <div>
          <label className="search">
            <I name="search" />
            <input
              type="search"
              id="search"
              placeholder="Tìm bài, ví dụ FEFO, alt, thanh toán…"
              value={term}
              onChange={(e) => {
                term = e.target.value
                refresh()
              }}
            />
          </label>
          <div id="found">
            <p className="dim">{list.length} bài</p>
            {list.length ? (
              <div className="panel">
                {list.map((q) => (
                  <Row key={q.id} q={q} />
                ))}
              </div>
            ) : (
              <Empty
                text={
                  topic === 'again'
                    ? 'Đánh dấu “Cần ôn lại” sau khi luyện để xem tại đây.'
                    : 'Không có kết quả.'
                }
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
function Saved() {
  const papers = cases.some((_, i) => db.marks['e' + i]),
    list = questions.filter((q) => db.marks[q.id])
  return (
    <>
      <Title name="Đã lưu" description="Dùng biểu tượng đánh dấu để giữ lại đề và bài cần ôn." />
      <div className="narrow">
        {papers && <Papers savedOnly />}
        {list.length > 0 && (
          <div className="panel">
            {list.map((q) => (
              <Row key={q.id} q={q} />
            ))}
          </div>
        )}
        {!papers && !list.length && <Empty text="Bạn chưa lưu bài nào." />}
      </div>
    </>
  )
}
function Sheets() {
  return aid.map(([h, ...s], i) => (
    <article key={i} className="a4">
      <div className="row smallline">EC312.R12 &nbsp; · &nbsp; Mặt {i + 1} / 4</div>
      <h2>{h}</h2>
      {sketches[i]}
      {s.map((v, j) => (j % 2 ? <p key={j}>{v}</p> : <h3 key={j}>{v}</h3>))}
      <footer>Ôn thi cuối kỳ · Bản tham khảo để chép tay</footer>
    </article>
  ))
}
function Handbook() {
  return (
    <>
      <Title
        name="Sổ tay 4 mặt A4"
        description="Bài 7 cho phép 2 tờ A4 viết tay hai mặt. Dùng bản in này để học và chọn nội dung chép tay."
      >
        <button className="btn" data-act="aidprint" onClick={() => printPage()}>
          <I name="print" /> In bản tham khảo
        </button>
      </Title>
      <div className="sheets">
        <Sheets />
      </div>
    </>
  )
}
function printPage(i?: number) {
  renderInto(
    '#print',
    i === undefined ? (
      <Sheets />
    ) : (
      <>
        <h1>
          EC312.R12 · Đề {fmt(i)} — {cases[i].title}
        </h1>
        <p>{hints[i].sref} · 90 phút · 10 điểm · Dùng 2 tờ A4 viết tay</p>
        <p>{cases[i].story}</p>
        {en.map((a, t) => (
          <section key={t}>
            <h2>
              Câu {t + 1} · {a} · 2 điểm
            </h2>
            <QuestionText q={{ ...examQ(i, t), i, q: undefined }} />
          </section>
        ))}
      </>
    ),
  )
  document.body.classList.add('printing')
  window.print()
}
addEventListener('afterprint', () => document.body.classList.remove('printing'))
function References() {
  const pages = [40, 13, 94, 6, 87, 79, 5, 49, 5, 95, 6, 159, 55]
  return (
    <>
      <Title
        name="Tài liệu đối chiếu"
        description="Mục Lý thuyết của EC312.R12 và thư mục được dẫn từ mã QR ở Bài 7."
      />
      <div className="layout split">
        <div>
          <h2>Học liệu trên Courses</h2>
          <p>Liên kết gốc cần đăng nhập UIT. Các bài luyện và hình lời giải đã có sẵn trên trang.</p>
          <div className="panel">
            {sources.map((id, i) => (
              <a
                key={i}
                className="source"
                href={'https://courses.uit.edu.vn/mod/resource/view.php?id=' + id}
                target="_blank"
                rel="noopener"
              >
                <I name="file" size={17} />
                <span>{refNames[i]}</span>
                <small>{pages[i]} trang</small>
                <I name="link" size={15} />
              </a>
            ))}
          </div>
        </div>
        <aside>
          {' '}
          <section className="panel pad">
            <h3>Đề mẫu của giảng viên</h3>
            <p>
              OnTap1 có 5 câu về bán lẻ đa kênh. OnTap2 có 4 câu về livestream. Trang diễn giải các bảng
              và bổ sung câu 5 cho đề 02. Lời giải và tiêu chí tự chấm trên trang do người soạn đề xuất.
              Thư mục còn có Review, mô tả và 5 sơ đồ mẫu trả hàng.
            </p>
            <a
              className="text"
              href="https://drive.google.com/drive/folders/1dr41LAGkWIV-7VTNUlVxSuQ476zPGtMd?usp=sharing"
              target="_blank"
              rel="noopener"
            >
              Mở thư mục đề mẫu <I name="link" size={16} />
            </a>
          </section>
          <section className="panel pad">
            <h3>Bài làm của bạn</h3>
            <p>
              BT1–4 cung cấp bối cảnh MEBE, yêu cầu, dữ liệu và quy trình. BT5–6 định hướng cách đánh số,
              chia nhánh và vẽ các tầng. Có 10 hình bài nộp BT5–6 cùng 12 sơ đồ đồ án để bạn đối chiếu.
            </p>
            <button className="text" data-act="topic:mine" onClick={() => action('topic:mine')}>
              Xem 22 bài có hình gốc <I name="arrow" size={16} />
            </button>
          </section>
          <section className="panel pad">
            <h3>Phạm vi thi</h3>
            <p>
              Ưu tiên Bài 7 trang 4–5, bốn dạng vẽ và câu tự luận. Các bài nền tảng giúp đọc đặc tả.
              Không đưa nội dung 5 tuần lab vào đề.
            </p>
            <a
              className="text"
              href="https://courses.uit.edu.vn/course/section.php?id=7533"
              target="_blank"
              rel="noopener"
            >
              Vào lớp EC312.R12 <I name="link" size={16} />
            </a>
          </section>
        </aside>
      </div>
    </>
  )
}
function structure() {
  const rows = [
    ['Đọc và gạch dữ kiện', '5 phút'],
    ['Kiến trúc hệ thống', '15 phút · 2 điểm'],
    ['Use Case', '12 phút · 2 điểm'],
    ['Class Diagram', '20 phút · 2 điểm'],
    ['Sequence Diagram', '20 phút · 2 điểm'],
    ['Tự luận', '13 phút · 2 điểm'],
    ['Soát lỗi', '5 phút'],
  ]
  showDialog(
    modal,
    <>
      <div className="row">
        <h2>Cấu trúc đề thi</h2>
        <button className="ib" onClick={() => modal.close()} title="Đóng" aria-label="Đóng">
          <I name="x" />
        </button>
      </div>
      <p>
        Theo Bài 7 trang 4, đề tự luận song ngữ Việt – Anh, làm trong 90 phút. Bạn có thể trả lời bằng
        tiếng Việt hoặc tiếng Anh. Được dùng hai tờ A4 viết tay cả hai mặt.
      </p>
      <h3>Gợi ý chia thời gian</h3>
      <div className="table">
        <table>
          <tbody>
            {rows.map(([t, s]) => (
              <tr key={t}>
                <th scope="row">{t}</th>
                <td>{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tiny">
        Bốn sơ đồ chiếm 8 điểm, tự luận 2 điểm. Thứ tự và cách chia từng câu dựa trên OnTap1. Thời gian
        mỗi câu và tiêu chí tự chấm là gợi ý.
      </p>
      <button className="btn" data-act="go:aid" onClick={() => go('aid')}>
        Xem sổ tay 4 mặt <I name="arrow" />
      </button>
    </>,
  )
}
function render() {
  const old = route
  route = (location.hash.slice(1) || 'home').split('/')
  if (route[0] === 'study' && old.length && old[0] !== 'study') from = old.join('/')
  modal.close()
  header()
  const [pg, s] = route,
    i = Number(s),
    q = getQ(s)
  paperUI.checkExpired()
  if (pg === 'paper' && cases[i]) paperUI.paper(i)
  else if (['run', 'review'].includes(pg) && cases[i] && db.exam[i]) paperUI.exam(i)
  else if (pg === 'learn') show(<Learn />)
  else if (pg === 'study' && q) paperUI.study(q, from)
  else if (pg === 'saved') show(<Saved />)
  else if (pg === 'aid') show(<Handbook />)
  else if (pg === 'refs') show(<References />)
  else show(<Papers />)
  window.scrollTo(0, 0)
  remember('EC312', location.hash.slice(1))
}
addEventListener('hashchange', render)
addEventListener('pageshow', (e) => {
  if (e.persisted) remember('EC312', location.hash.slice(1))
})
render()
connectCloud()
