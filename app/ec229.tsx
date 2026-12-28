import { Fragment, useState, type CSSProperties, type ReactNode } from 'react'
import { lawExam } from './exams/LawExam'
import { pad, showDialog, useRefresh } from './exams/shared'
import { boot, screen, renderInto, notifier } from './courses/boot'
import { Law } from './courses/Law'
import { StillLife } from './shared/Volume'
import { store, remember, connectCloud } from './shared/store'
import { ModeButton } from './shared/theme'
import {
  cases,
  tests,
  items,
  sums,
  sample,
  abbr,
  titles,
  notes,
  paths,
  nav,
  data,
  colors,
  links,
  num,
  type Progress,
  type Topic,
  type Case,
} from './study/lawData'
import { Rates, TaxTable, Print } from './study/LawPrint'

const key = 'ec229-r11-study-v1'
const state: Progress = { known: {}, saved: {}, q: {}, runs: {}, draft: {}, math: {}, last: 1 }
let failed = false,
  view = '',
  route: string[] = []
try {
  Object.assign(state, JSON.parse(store.getItem(key) || '{}'))
} catch {
  failed = true
}
boot('EC229', () => go('sources'))
const dlg = document.querySelector<HTMLDialogElement>('#dlg')!
const toast = notifier('#snack', 3200)
function save() {
  try {
    store.setItem(key, JSON.stringify(state))
  } catch {
    failed = true
    toast('Không lưu được trên thiết bị. Hãy giữ tab mở và in bài trước khi đóng.')
  }
}
function go(s: string) {
  dlg.close()
  if (location.hash.slice(1) === s.replaceAll(' ', '/')) render()
  else location.hash = s.replaceAll(' ', '/')
}
function slide(c: number, p: number) {
  const url = data.pdf[c - 1]
  if (url) window.open(url + '#page=' + (p || 1), '_blank', 'noopener,noreferrer')
}
const doneN = (c?: number) => items(c).filter((x) => state.known[x.id]).length
const countSaved = () => Object.values(state.saved).filter(Boolean).length
const runN = () => Object.values(state.runs).filter((r) => r.end).length
const correct = () => Object.values(state.q).filter((a) => a === true).length
const wrong = () => notes.filter((x) => state.q[x.id] === false)
const group = (f: string, x: Topic) => f === '0' || (f === 'tax' ? x.id >= 49 : +f === x.c)
function mark(k: string) {
  state.saved[k] = !state.saved[k]
  save()
  tools()
  toast(state.saved[k] ? 'Đã lưu vào mục đánh dấu' : 'Đã bỏ đánh dấu')
  if (view === 'saved') render(true)
}
function show(content: ReactNode) {
  screen(
    <>
      {failed && (
        <p className="notice">Trình duyệt đang chặn lưu cục bộ. Tiến độ chỉ có trong tab này.</p>
      )}
      {content}
    </>,
  )
}
const paperUI = lawExam({
  state,
  tests,
  cases,
  paths,
  notes,
  group,
  slide,
  dialog: dlg,
  go,
  save,
  toast,
  mark,
  showScreen: show,
  redraw: () => render(),
  print: printPage,
})
function icon(k: string) {
  return k ? (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[k as keyof typeof paths]} />
    </svg>
  ) : null
}
function btn(
  action: string,
  label: ReactNode,
  iconName = '',
  css = 'ghost',
  run?: () => void,
  title?: string,
  current?: boolean,
) {
  return (
    <button
      key={action}
      type="button"
      className={css}
      data-a={action}
      title={title}
      aria-label={title}
      aria-current={current ? 'page' : undefined}
      onClick={run ?? (() => go(action.slice(3)))}
    >
      {icon(iconName)}
      {label}
    </button>
  )
}
const ib = (a: string, k: string, title: string, on = false, run?: () => void) =>
  btn(a, '', k, 'icoBtn' + (on ? ' selected' : ''), run, title)
const back = (s = 'home', t = 'Tổng quan') => btn('go ' + s, t, 'back', 'crumb')
function head(t: string, p = '', act?: ReactNode) {
  return (
    <div className="row">
      <div>
        <h1>{t}</h1>
        {p && <p className="sub">{p}</p>}
      </div>
      {act}
    </div>
  )
}
function modal(title: string, body: ReactNode) {
  showDialog(
    dlg,
    <>
      <div className="line">
        <h3>{title}</h3>
        {ib('close', 'close', 'Đóng', false, () => dlg.close())}
      </div>
      {body}
    </>,
  )
}
function tools() {
  renderInto(
    '.uit-bar .tools',
    <>
      {ib('search', 'search', 'Tìm kiếm (Ctrl K)', false, search)}
      {ib('go saved', 'save', 'Đã đánh dấu', countSaved() > 0)}
      {btn('prints', <span>In tài liệu</span>, 'print', 'ghost', prints)}
      <ModeButton />
    </>,
  )
}
const sections: Record<string, string> = {
  topic: 'study',
  tax: 'study',
  review: 'practice',
  quiz: 'practice',
  card: 'practice',
  case: 'practice',
  math: 'practice',
  exam: 'exams',
  saved: 'study',
}
function render(keep = false) {
  dlg.close()
  const y = scrollY,
    path = location.hash.slice(1)
  route = (/^[a-zA-Z0-9_/-]*$/.test(path) ? path : 'home').split('/')
  view = route[0] || 'home'
  const [, a, b] = route,
    active = sections[view] || view
  renderInto(
    '.uit-bar .nav',
    nav.map(([u, t, k]) =>
      btn('go ' + u, t, k, u === active ? 'on' : '', () => go(u), undefined, u === active),
    ),
  )
  tools()
  switch (view) {
    case 'home':
      show(<Home />)
      break
    case 'study': {
      const c = titles[+a] ? +a : 0
      if (c) {
        state.last = c
        save()
      }
      show(<Study c={c} open={+b} />)
      break
    }
    case 'tax':
      show(<Tax />)
      break
    case 'saved':
      show(<Saved />)
      break
    case 'practice':
      show(<Practice mode={a || 'quiz'} filter={b || '0'} />)
      break
    case 'quiz':
    case 'card':
      if (paperUI.restore(a || '0', b)) paperUI.showRound()
      else show(<Practice mode={b || 'quiz'} filter={a || '0'} />)
      break
    case 'math':
      show(<Calc i={sums[+a] ? +a : 0} />)
      break
    case 'case':
    case 'exams':
    case 'exam':
      paperUI.show(view, +a)
      break
    case 'sources':
      show(<Sources />)
      break
    default:
      return go('home')
  }
  const note = document.getElementById('note' + b)
  if (keep) scrollTo(0, y)
  else if (view === 'study' && note) note.scrollIntoView({ block: 'start' })
  else scrollTo(0, 0)
  remember('EC229', path)
}
function Home() {
  const resume = Object.keys(state.runs).find((k) => !state.runs[+k].end && /^\d+$/.test(k))
  return (
    <Law
      art={<StillLife course="EC229" />}
      navigate={go}
      {...{
        chapters: titles.slice(1).map((title, i) => {
          const c = i + 1,
            done = doneN(c),
            list = items(c)
          return {
            title,
            total: list.length,
            done,
            active: done > 0 || list.some((x) => Object.hasOwn(state.q, x.id)),
          }
        }),
        resume,
        last: Number(state.last) || 1,
        known: doneN(),
        total: notes.length,
        submitted: runN(),
        tests: tests.length,
        wrong: wrong().length,
        saved: countSaved(),
        correct: correct(),
        cases: cases.length,
      }}
    />
  )
}
function Note({ x, open = false }: { x: Topic; open?: boolean }) {
  const [expanded, expand] = useState(open),
    refresh = useRefresh(),
    k = 'n' + x.id,
    known = state.known[x.id]
  function learn() {
    state.known[x.id] = !known
    save()
    refresh()
  }
  return (
    <details
      id={'note' + x.id}
      className="topic jump"
      open={expanded}
      onToggle={(e) => expand(e.currentTarget.open)}
    >
      <summary>
        <span className={known ? 'ok' : 'arr'}>{icon(known ? 'check' : 'circle')}</span>
        <span className="grow">{x.t}</span>
        <span className="arr">{icon('next')}</span>
      </summary>
      <div className="body">
        <p>{x.a}</p>
        <p className="hint">{x.ex}</p>
        <div className="ref">{x.r}</div>
        <div className="line">
          <div className="flex">
            {btn(
              'slide ' + x.c + ' ' + parseInt(x.p),
              'C' + x.c + ' · PDF tr. ' + x.p,
              'out',
              'text',
              () => slide(x.c, parseInt(x.p)),
            )}
          </div>
          <div className="flex">
            {ib(
              'mark ' + k,
              'save',
              state.saved[k] ? 'Bỏ đánh dấu' : 'Đánh dấu để ôn lại',
              state.saved[k],
              () => {
                mark(k)
                refresh()
              },
            )}
            {btn(
              'learn ' + x.id,
              known ? 'Đã nhớ' : 'Đánh dấu đã nhớ',
              'check',
              known ? 'ghost sm done' : 'ghost sm',
              learn,
            )}
          </div>
        </div>
      </div>
    </details>
  )
}
function Study({ c, open }: { c: number; open: number }) {
  const [all, toggle] = useState(false)
  function expand() {
    document.querySelectorAll<HTMLDetailsElement>('.topic').forEach((d) => (d.open = !all))
    toggle(!all)
  }
  if (!c)
    return (
      <div className="page narrow">
        {head(
          'Kiến thức theo chương',
          '60 chủ đề kèm ví dụ, căn cứ và slide gốc.',
          btn('go tax', 'Ôn thuế', 'calc', 'btn'),
        )}
        <div className="list">
          {titles.slice(1).map((t, j) => {
            const i = j + 1,
              [ic, col, p] = colors[i],
              d = doneN(i),
              l = items(i).length
            return (
              <button
                key={i}
                className="chapter"
                onClick={() => go('study ' + i)}
                data-a={'go study ' + i}
                style={{ '--c': col, '--p': p } as CSSProperties}
              >
                <span className="tile">{icon(ic)}</span>
                <span className="grow">
                  <span>Chương {i}</span>
                  <strong>{t}</strong>
                </span>
                <small>{d ? d + ' / ' + l + ' đã nhớ' : l + ' chủ đề'}</small>
                <span className="arr">{icon(d === l ? 'check' : 'next')}</span>
              </button>
            )
          })}
        </div>
        {btn('go saved', 'Xem nội dung đã lưu', 'save')}
      </div>
    )
  return (
    <div className="page narrow">
      {back('study', 'Tất cả chương')}
      {head(
        titles[c],
        'Chương ' + c + ' · ' + items(c).length + ' chủ đề · Chọn từng câu để xem lời giải.',
        btn('slide ' + c + ' 1', 'Slide gốc', 'out', 'ghost', () => slide(c, 1)),
      )}
      <div className="actions">
        {btn('go practice quiz ' + c, 'Luyện câu hỏi', 'layers', 'btn')}
        {btn('go practice case ' + c, 'Tự luận', 'edit')}
        {btn('print ch ' + c, 'In chương', 'print', 'ghost', () => printPage('ch', c))}
        {c === 6 && btn('go tax', 'Ôn thuế', 'fire')}
        {btn('expand', all ? 'Thu gọn' : 'Mở tất cả', '', 'text', expand)}
      </div>
      {c === 6 && (
        <details className="box">
          <summary>Bảng tỷ lệ trong NĐ 117 và ví dụ tính</summary>
          <Rates />
        </details>
      )}
      <div className="stack topics">
        {items(c).map((x) => (
          <Note key={x.id} x={x} open={x.id === open} />
        ))}
      </div>
      <div className="line">
        {back('study', 'Mục lục')}
        {btn(
          c < 6 ? 'go study ' + (c + 1) : 'go exams',
          c < 6 ? 'Chương ' + (c + 1) : 'Chọn đề thi thử',
          'arrow',
          'btn',
        )}
      </div>
    </div>
  )
}
function Tax() {
  return (
    <div className="page narrow">
      {back()}
      {head(
        'Thuế trong TMĐT',
        'Chương 6 · Phần VI, trang PDF 16–24',
        btn('print tax', 'In chuyên đề', 'print', 'ghost', () => printPage('tax')),
      )}
      <div className="notice">
        <b>Chú ý kỳ áp dụng.</b> Slide giảng NĐ 117/2025. Từ 01/07/2026, NĐ 252/2026 thay thế theo điểm d
        khoản 3 Điều 74. Thông báo lớp không nêu số thông tư. TT 18, 50 và 89/2026 là phần đọc bổ sung đã
        đối chiếu. Các bài tính năm dùng kỳ 2026.
      </div>

      <div className="actions">
        {btn('go math', 'Bài tính thuế', 'calc', 'btn')}
        {btn('go practice case tax', '12 tình huống', 'edit')}
        {btn('go practice quiz tax', 'Hỏi nhanh', 'layers')}
        {btn('go sources', 'Nguồn luật', 'law')}
      </div>
      <div className="box stack">
        <TaxTable />
      </div>
      <div className="box stack">
        <Rates />
      </div>
      <div className="stack topics">
        {notes.slice(49).map((x) => (
          <Note key={x.id} x={x} />
        ))}
      </div>
    </div>
  )
}
function Saved() {
  const n = notes.filter((x) => state.saved['n' + x.id]),
    c = cases.filter((x) => state.saved['c' + x.id])
  return (
    <div className="page narrow">
      {back()}
      {head('Đã đánh dấu', n.length + ' chủ đề và ' + c.length + ' tình huống')}
      {n.map((x) => (
        <Note key={x.id} x={x} />
      ))}
      {c.length > 0 && caseList(c)}
      {!n.length && !c.length && (
        <div className="box stack">
          Dùng biểu tượng dấu trang ở mỗi chủ đề hoặc tình huống để lưu vào đây.
          {btn('go study', 'Chọn chương', 'book', 'btn')}
        </div>
      )}
    </div>
  )
}
function caseList(l: Case[]) {
  return (
    <div className="list">
      {l.map((x) =>
        btn(
          'go case ' + x.id,
          <>
            <span className="tile">{pad(x.id + 1)}</span>
            <span className="grow">
              {x.t}
              <small>
                Đề {pad(x.n + 1)} · Chương {[...x.tags].join(' và ')} · {x.src}
              </small>
            </span>
            {icon('next')}
          </>,
          '',
          'entry',
        ),
      )}
    </div>
  )
}
function Practice({ mode: m, filter: f }: { mode: string; filter: string }) {
  const l = m === 'wrong' ? wrong() : notes.filter((x) => group(f, x))
  const options = [
    'Tất cả chương',
    ...titles.slice(1).map((_, i) => 'Chương ' + (i + 1)),
    'Riêng phần thuế',
  ]
  const modes = [
    ['quiz', 'Hỏi nhanh'],
    ['card', 'Thẻ nhớ'],
    ['case', 'Tự luận'],
    ['math', 'Tính thuế'],
    ['sample', 'Bài trên lớp'],
    ['wrong', 'Câu sai (' + wrong().length + ')'],
  ]
  return (
    <div className="page narrow">
      {head('Luyện tập', 'Chọn dạng bài để ôn từng kỹ năng.', btn('go exams', 'Thi thử', 'time'))}
      <div className="actions">
        {modes.map(([u, t]) =>
          btn('go practice ' + u + ' ' + f, t, '', 'chip ' + (m === u ? 'on' : '')),
        )}
      </div>
      {!['wrong', 'math', 'sample'].includes(m) && (
        <div className="line">
          <select
            aria-label="Lọc theo chương"
            id="filter"
            value={f}
            onChange={(e) => go('practice ' + m + ' ' + e.target.value)}
          >
            {options.map((t, i) => (
              <option key={i} value={i === 7 ? 'tax' : i}>
                {t}
              </option>
            ))}
          </select>
          <small>{f === 'tax' ? 'Chuyên đề thuế' : +f ? titles[+f] : 'Ôn tổng hợp'}</small>
        </div>
      )}
      {m === 'sample' ? (
        <Sample />
      ) : m === 'case' ? (
        caseList(cases.filter((x) => f === '0' || x.tags.includes(f === 'tax' ? '6' : f)))
      ) : m === 'math' ? (
        <div className="list">
          {sums.map(([x], i) =>
            btn(
              'go math ' + i,
              <>
                <span className="tile">{pad(i + 1)}</span>
                <span className="grow">
                  {x}
                  <small>
                    {state.math[i] === true
                      ? 'Đã giải đúng'
                      : state.math[i] === false
                        ? 'Cần ôn lại'
                        : 'Nhập kết quả · có lời giải'}
                  </small>
                </span>
                {icon('next')}
              </>,
              '',
              'entry',
            ),
          )}
        </div>
      ) : (
        <>
          <section className="box stack">
            <div className="line">
              <h2>
                {m === 'card'
                  ? 'Tự kiểm tra trí nhớ'
                  : m === 'wrong'
                    ? 'Ôn lại câu sai'
                    : 'Đúng / sai và trắc nghiệm'}
              </h2>
              <span className="tag">{l.length} câu</span>
            </div>
            <p>
              {m === 'card'
                ? 'Tự nói câu trả lời trước khi lật thẻ. Chọn “Đã nhớ” để cập nhật tiến độ chương.'
                : m === 'wrong'
                  ? l.length
                    ? 'Các câu trả lời sai gần nhất sẽ được loại khỏi danh sách khi bạn làm đúng.'
                    : 'Chưa có câu sai. Thử một lượt hỏi nhanh để kiểm tra những điểm dễ nhầm.'
                  : 'Mỗi câu có giải thích, ví dụ và căn cứ. Kết quả gần nhất được lưu để bạn luyện lại câu chưa đúng.'}
            </p>
            {l.length ? (
              <div className="actions">
                {[10, 20, 0]
                  .filter((n) => n < l.length)
                  .map((n) =>
                    btn(
                      'start ' + m + ' ' + f + ' ' + n,
                      n ? n + ' câu' : 'Cả bộ ' + l.length + ' câu',
                      'play',
                      n === 10 || l.length <= 10 ? 'btn' : 'ghost',
                      () => paperUI.startRound(m, f, String(n)),
                    ),
                  )}
              </div>
            ) : (
              btn('go practice quiz', 'Hỏi nhanh', 'layers', 'btn')
            )}
          </section>
          {m === 'wrong' && l.length > 0 && (
            <div className="list">
              {l.map((x) =>
                btn(
                  'go study ' + x.c + ' ' + x.id,
                  <>
                    <span className="grow">
                      {x.q}
                      <small>Xem kiến thức chương {x.c}</small>
                    </span>
                    {icon('next')}
                  </>,
                  '',
                  'entry',
                ),
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
function Calc({ i }: { i: number }) {
  const [t, p, ans, work, r] = sums[i],
    [value, edit] = useState(''),
    [result, set] = useState<'reveal' | 'yes' | 'no'>()
  function check() {
    const s = value.trim().replace(',', '.')
    if (!/^\d+(\.\d+)?$/.test(s))
      return toast('Nhập số theo triệu đồng, không dùng dấu tách hàng nghìn.')
    const ok = Math.abs(Number(s) - ans) < 1e-6
    state.math[i] = ok
    save()
    set(ok ? 'yes' : 'no')
  }
  return (
    <div className="page narrow">
      {back('practice math', '12 bài tính thuế')}
      <div className="box stack">
        <div>
          <span className="tag">Bài {i + 1} / 12</span>
        </div>
        <h2>{t}</h2>
        <p>{p}</p>
        <form
          className="stack"
          id="calc"
          onSubmit={(e) => {
            e.preventDefault()
            check()
          }}
        >
          <label htmlFor="number">Kết quả theo triệu đồng</label>
          <input
            type="text"
            id="number"
            inputMode="decimal"
            required
            placeholder="Ví dụ 12,5"
            value={value}
            onChange={(e) => edit(e.target.value)}
            style={{
              font: 'inherit',
              padding: 13,
              border: '1px solid var(--line)',
              borderRadius: 9,
              width: '100%',
            }}
          />
          <div className="actions">
            <button className="btn" type="submit">
              Kiểm tra
            </button>
            {btn('reveal', 'Xem lời giải', '', 'text', () => set('reveal'))}
          </div>
        </form>
        <div id="solution">
          {result && (
            <div className="answer stack">
              <b className={result === 'no' ? 'bad' : 'ok'}>
                {result === 'reveal' ? '' : result === 'yes' ? 'Chính xác. ' : 'Chưa đúng. '}Kết quả{' '}
                {num(ans)} triệu đồng
              </b>
              <p>{work}</p>
              <small>{r}</small>
            </div>
          )}
        </div>
        <div className="line">
          {btn('go tax', 'Ôn công thức', 'book', 'text')}
          {btn(
            i === 11 ? 'go practice math' : 'go math ' + (i + 1),
            i === 11 ? 'Danh sách bài' : 'Bài tiếp theo',
            'arrow',
          )}
        </div>
      </div>
      <small>
        Bài mô phỏng theo giả thiết đã cho. Khi làm tự luận, ghi đơn vị, cơ sở tính và thời điểm áp dụng.
      </small>
    </div>
  )
}
function Sample() {
  return (
    <div className="stack">
      <section className="box stack">
        <h2>Máy lọc không khí</h2>
        <div className="line">
          <span className="tag">Bài tập trên Courses</span>
          {btn('print sample', 'In bài mẫu', 'print', 'ghost sm', () => printPage('sample'))}
        </div>
        <p className="prompt">
          Website niêm yết máy 4,99 triệu, hôm nay 3,99 triệu, hứa chính hãng và bảo hành 24 tháng nhưng
          thiếu xuất xứ. Website từ chối mọi trách nhiệm, cấm đổi trả. Sau thanh toán, shop báo hết hàng,
          đề xuất máy đắt hơn và không chịu hoàn tiền. Khách cho rằng sản phẩm khác quảng cáo.
        </p>
        <p className="hint">
          <b>Điểm cần làm rõ.</b> Nếu chưa giao hàng, tập trung vào việc nhận tiền và không thực hiện
          đơn. Nếu khách đã nhận máy thay thế, cần xem khách có chấp nhận đổi hay không và máy thực tế
          khác quảng cáo ở điểm nào.
        </p>
        <p>
          Thử trả lời trước khi mở từng phần. Điểm bên dưới theo bài tập trên Courses, phần giải do bộ ôn
          biên soạn.
        </p>
        {sample.map(([q, a]) => (
          <details key={q} className="topic">
            <summary>
              <span className="grow">{q}</span>
              <span className="arr">{icon('next')}</span>
            </summary>
            <div className="body">{a}</div>
          </details>
        ))}
      </section>
      <section className="box stack">
        <h2>Bài kiểm tra tại lớp ngày 28/10</h2>
        <p>
          Dành 30 phút viết trên giấy, mỗi câu 15 phút. Cấu trúc bài kiểm tra gồm hai câu, mỗi câu 5
          điểm. Hai tình huống dưới đây đã được chuyển thể để luyện.
        </p>
        {caseList([cases[1], cases[9]])}
        <p className="hint">
          Với Beauty House, tự soát các hành vi thu, công khai, lưu và đổi mục đích, quyền của khách và
          tối thiểu hai biện pháp. Với Shop X, phân biệt hai nhóm quyền, trách nhiệm của shop và sàn, rồi
          nêu tối thiểu hai cách phòng ngừa.
        </p>
      </section>
    </div>
  )
}
function linkList(rows: string[][]) {
  return (
    <div className="linklist">
      {rows.map(([t, u]) => (
        <a key={t} href={u} target="_blank" rel="noopener noreferrer">
          {t}
          {icon('out')}
        </a>
      ))}
    </div>
  )
}
function Sources() {
  return (
    <div className="page narrow">
      {head(
        'Tra cứu tài liệu',
        'Bản ôn tập theo EC229.R11 · Học kỳ cuối năm 2026',
        btn('search', 'Tìm nhanh', 'search', 'btn', search),
      )}
      <div className="box stack">
        <h2>Slide gốc của lớp</h2>
        <p>
          6 PDF được nhúng trong trang. Số trang trong từng chủ đề tính theo trang của PDF, thường có hai
          slide trên một trang.
        </p>
        <div className="list">
          {titles.slice(1).map((t, i) =>
            btn(
              'slide ' + (i + 1) + ' 1',
              <>
                <span className="grow">
                  {i + 1}. {t}
                </span>
                {icon('out')}
              </>,
              '',
              'entry',
            ),
          )}
        </div>
        {linkList([
          [
            'Courses · Tệp slide giảng viên đăng ngày 24/11/2026',
            'https://courses.uit.edu.vn/mod/forum/discuss.php?d=4378',
          ],
          [
            'Courses · Bài tập máy lọc không khí',
            'https://courses.uit.edu.vn/mod/assign/view.php?id=22610',
          ],
        ])}
        <p className="minor">
          Đã tham khảo thông báo thi và thảo luận SHTT trong nhóm Zalo EC229.R11, bài kiểm tra 28/10 về
          Beauty House và Shop X, hướng dẫn đồ án, chủ đề Asahi của nhóm 1 và chuyên đề Luật TMĐT ngày
          10/09. Các tình huống đã được biên soạn lại để luyện thi. Tên riêng trong bài không phải kết
          luận vi phạm.
        </p>
      </div>
      <div className="box stack">
        <h2>Cách đọc căn cứ</h2>
        <p>
          Chữ viết tắt theo sau bằng số điều. Ví dụ, GD 11 là Điều 11 Luật Giao dịch điện tử. C2 tr. 26
          là trang PDF 26 của Chương 2.
        </p>
        <div className="sourcegrid">
          {abbr.map(([k, v]) => (
            <Fragment key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </Fragment>
          ))}
        </div>
        <p className="hint">
          Đối chiếu bản luật khi số điều trong slide khác văn bản. Với thông điệp dữ liệu, Điều 8–11 Luật
          GDĐT lần lượt quy định giá trị pháp lý, văn bản, bản gốc và chứng cứ. Điều 12 quy định chuyển
          đổi hình thức.
        </p>
      </div>
      <div className="box">
        <h2>Thuế và thông tư</h2>
        <p className="minor">
          Tài liệu lớp nhấn mạnh thuế, chưa xác định một số hiệu thông tư cụ thể. Nguồn bổ sung dưới đây
          dùng để đối chiếu tình huống. Lưu ý NĐ 117 đã được thay thế từ 01/07/2026. Không áp dụng thay
          đổi riêng cho năm 2027 vào bài năm 2026.
        </p>
        {linkList(links.slice(11))}
      </div>
      <div className="box">
        <h2>Văn bản theo chủ đề</h2>
        <p className="minor">
          Mở văn bản gốc cần mạng. Kiểm tra hiệu lực tại thời điểm giao dịch, kể cả chú thích trong bản
          hợp nhất.
        </p>
        {linkList(links.slice(0, 11))}
      </div>
      <div className="hint">
        Đây là bộ đề mô phỏng tự biên soạn. Đề thi thật và thang chấm do giảng viên quyết định. Tiến độ
        của khách được lưu trên trình duyệt này. Đăng nhập để đồng bộ giữa các thiết bị.
      </div>
    </div>
  )
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const index = [
  ...notes.map((x) => ({
    title: x.t,
    body: [x.a, x.ex, x.r, x.q].join(' '),
    path: 'study ' + x.c + ' ' + x.id,
    sub: 'Chương ' + x.c + ' · ' + x.r,
  })),
  ...cases.map((c) => ({
    title: c.t,
    body: [c.p, ...c.a.flat()].join(' '),
    path: 'case ' + c.id,
    sub: 'Đề ' + pad(c.n + 1) + ' · ' + c.src,
  })),
  ...links.map(([title, url]) => ({ title, url, body: '' })),
]
function Search() {
  const [query, change] = useState('')
  const t = norm(query).replace(/^dieu /, '')
  const results = index
    .map((item) => ({
      item,
      score: norm(item.title).includes(t) ? 2 : norm(item.body).includes(t) ? 1 : 0,
    }))
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
  return (
    <div className="stack">
      <input
        type="search"
        id="query"
        aria-label="Tìm kiếm"
        placeholder="Thử “Điều 38”, “OTP”, “thuế”, “Beauty House”…"
        value={query}
        onChange={(e) => change(e.target.value)}
      />
      <div className="list" id="matches">
        {results.length ? (
          results.map(({ item }) =>
            'url' in item ? (
              <a
                key={item.url}
                className="entry"
                target="_blank"
                rel="noopener noreferrer"
                href={item.url}
              >
                {item.title}
                {icon('out')}
              </a>
            ) : (
              btn(
                'go ' + item.path,
                <>
                  <span className="grow">
                    {item.title}
                    <small>{item.sub}</small>
                  </span>
                  {icon('next')}
                </>,
                '',
                'entry',
              )
            ),
          )
        ) : (
          <div className="box">Không tìm thấy. Thử từ khóa ngắn hơn hoặc số điều luật.</div>
        )}
      </div>
    </div>
  )
}
function search() {
  modal('Tìm trong bộ ôn tập', <Search />)
  document.querySelector<HTMLInputElement>('#query')!.focus()
}
function prints() {
  modal(
    'In tài liệu A4',
    <div className="stack">
      <p>Chọn bộ muốn in. Bạn có thể chọn lưu PDF trong hộp thoại in.</p>
      {[
        ['notes', 'Sổ tay 6 chương và chỉ mục', 'book'],
        ['tax', 'Chuyên đề thuế và bài tính', 'calc'],
        ['exams', '12 đề không kèm đáp án', 'exam'],
        ['keys', 'Gợi ý trả lời 12 đề', 'file'],
      ].map(([kind, t, k]) =>
        btn('print ' + kind, t, k, kind === 'notes' ? 'btn' : 'ghost', () => printPage(kind)),
      )}
      <small>Có thể in từng chương trong Kiến thức hoặc từng đề trong Thi thử.</small>
    </div>,
  )
}
function printBody(kind: string, i = 0) {
  renderInto('#paper', <Print kind={kind} i={i} runs={state.runs} />)
}
function printPage(kind: string, i?: number) {
  dlg.close()
  printBody(kind, i)
  window.print()
}
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search()
  }
})
addEventListener('hashchange', () => render())
addEventListener('beforeprint', () => {
  if (document.getElementById('paper')!.childElementCount) return
  const n = +route[1]
  if (view === 'exam' && state.runs[n]) printBody(state.runs[n].end ? 'work' : 'exam', n)
  else if (view === 'study' && titles[n]) printBody('ch', n)
  else printBody(view === 'tax' ? 'tax' : 'notes')
})
addEventListener('afterprint', () => renderInto('#paper', null))
addEventListener('storage', (e) => {
  if (!store.uid && e.key === key && e.newValue) {
    try {
      Object.assign(state, JSON.parse(e.newValue))
    } catch {}
  }
})
addEventListener('pageshow', (e) => {
  if (e.persisted) remember('EC229', location.hash.slice(1))
})
render()
connectCloud()
