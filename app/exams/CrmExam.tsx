import { Matrix } from '../study/CrmMatrix'
import { tables } from '../content/ec213.json'
export const archive = new URLSearchParams(location.search).has('archive')
export const split = archive ? 210 : 180
const size = archive ? 35 : 30
const writing = archive ? 3 : 2
const maximum = (id: number) => (archive ? 1 : id % 2 === 0 ? 3 : 2)
const maxWritten = (s: Attempt) => written(s).reduce((sum, id) => sum + maximum(id), 0)
const objective = (n: number) => (archive ? n * 0.2 : (n * 5) / 30)
import { useEffect, type ReactNode } from 'react'
import { paths, type SymbolName } from '../shared/icons'
import { Clock, duration, range, showDialog, shuffled, useRefresh, watchTime } from './shared'

type Attempt = {
  key: string
  title: string
  ids: number[]
  exam: boolean
  minutes: number
  code: number | null
  start: number
  end: number
  answers: Record<number, number | string>
  tables?: Record<number, string[][]>
  rubric: Record<number, number[]>
  rated: number[]
  shown: number[]
  orders: number[][]
  at: number
}
type Result = Attempt & { date: number; auto: boolean }
type Props = {
  db: { done: Result[]; active: Record<string, Attempt>; errors: number[]; saved: number[] }
  bank: string[][]
  topics: string[]
  calculations: number[]
  signed: boolean
  dialog: HTMLDialogElement
  chapterName: (n: number) => string
  nameOf: (n: number) => string
  save: () => void
  toast: (message: string) => void
  navTo: (page: number) => void
  home: () => void
  remember: (path: string) => void
  view: (content: ReactNode, top: boolean) => void
  current: () => { cur: Attempt | null; idx: number; page: number; review: boolean }
  setCurrent: (s: Attempt | null, idx: number, review: boolean, page: number) => void
}
const all = range(split),
  essays = range(writing * 6, split)
const fmt = (n: number) => Number(n.toFixed(2)).toLocaleString('vi-VN')
const multiple = (s: Attempt) => s.ids.filter((id) => id < split)
const written = (s: Attempt) => s.ids.filter((id) => id >= split)
const answered = (s: Attempt, id: number) =>
  id < split
    ? s.answers[id] != null
    : !!String(s.answers[id] ?? '').trim() || !!s.tables?.[id]?.some((row) => row.some((v) => v.trim()))
const right = (s: Attempt, id: number) => s.answers[id] === 0
const correct = (s: Attempt) => multiple(s).filter((id) => right(s, id)).length
const completed = (s: Attempt) => s.ids.filter((id) => answered(s, id)).length
const complete = (s: Attempt) => written(s).every((id) => s.rated.includes(id))
const points = (s: Attempt, id: number) => (s.rubric[id] || []).length * (archive ? 0.25 : 0.5)
const essayScore = (s: Attempt) => written(s).reduce((v, id) => v + points(s, id), 0)
const score = (s: Attempt) => objective(correct(s)) + essayScore(s)
function summary(s: Attempt) {
  const m = multiple(s).length,
    e = written(s).length,
    parts = []
  if (m) parts.push('Trắc nghiệm ' + correct(s) + '/' + m + ' câu đúng')
  if (e)
    parts.push(
      'Tự luận ' + (complete(s) ? fmt(essayScore(s)) + '/' + maxWritten(s) + ' điểm' : 'chưa chấm xong'),
    )
  return parts.join(' · ')
}
export function Icon({ name, fill = false }: { name: SymbolName; fill?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="i"
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Button({
  icon,
  css = '',
  run,
  children,
}: {
  icon?: SymbolName
  css?: string
  run: () => void
  children: ReactNode
}) {
  return (
    <button className={'btn ' + css} onClick={() => run()}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  )
}
export function crmExam({
  db,
  bank,
  topics,
  calculations,
  signed,
  dialog,
  chapterName,
  nameOf,
  save,
  toast,
  navTo,
  home,
  remember,
  view,
  current,
  setCurrent,
}: Props) {
  const tagged = (ids: number[], n: number) => ids.filter((id) => Number(bank[id][0]) === n)
  const close = () => dialog.close()
  function modal(title: string, body: ReactNode, actions: ReactNode) {
    showDialog(
      dialog,
      <div className="modal">
        <div className="between">
          <h2 id="dialogTitle">{title}</h2>
          <button className="icon" aria-label="Đóng" onClick={close}>
            <Icon name="x" />
          </button>
        </div>
        <div className="body">{body}</div>
        <div className="actions">{actions}</div>
      </div>,
    )
  }
  function open(content: ReactNode, top = true) {
    view(content, top)
  }
  function quick() {
    const qty = { current: null as HTMLSelectElement | null }
    modal(
      'Luyện nhanh',
      <>
        <p>
          Chọn số câu trắc nghiệm ngẫu nhiên. Bạn có thể xem giải thích sau từng câu, không giới hạn thời
          gian.
        </p>
        <label>
          <b>Số câu</b>
          <select id="qty" ref={qty}>
            {[10, 15, 20, size].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </>,
      <Button css="primary" icon="zap" run={() => practice('fast', Number(qty.current?.value))}>
        Bắt đầu luyện
      </Button>,
    )
  }
  function prepare(i: number) {
    const title = i < 0 ? 'Đề ngẫu nhiên' : nameOf(i),
      key = 'exam' + i
    if (db.active[key]) return resume(key)
    const minutes = { current: null as HTMLSelectElement | null }
    function begin() {
      const ids =
        i < 0
          ? shuffled(
              range(archive ? 15 : 6, 1).flatMap((t) =>
                shuffled(tagged(all, t)).slice(
                  0,
                  archive ? tagged(range(size), t).length : [4, 4, 7, 7, 4, 4][t - 1],
                ),
              ),
            )
          : range(size, size * i)
      ids.push(
        ...(i < 0
          ? archive
            ? shuffled(essays).slice(0, 3)
            : [3, 2].map((v) => shuffled(essays.filter((id) => maximum(id) === v))[0])
          : range(writing, split + writing * i)),
      )
      start(key, title, ids, true, archive ? Number(minutes.current?.value) : 75, i)
    }
    modal(
      title,
      <>
        {archive ? (
          <>
            {' '}
            <div className="notice">
              {i < 0
                ? 'Trộn câu từ 6 đề, giữ đủ 14 chương và phần SRM.'
                : 'Trọng tâm tự luận theo tên đề. Trắc nghiệm bao quát toàn môn.'}
              <div className="meta">
                <span>
                  <Icon name="mc" />
                  35 trắc nghiệm
                </span>
                <span>
                  <Icon name="pen" />3 tự luận
                </span>
              </div>
            </div>
            <p className="topgap">
              Trắc nghiệm chấm tự động 7 điểm. Tự luận tự chấm 3 điểm theo gợi ý sau khi nộp.
            </p>
            <br />
            <label>
              <b>Thời gian thi thử</b>
              <select ref={minutes} id="minutes">
                <option value="60">60 phút</option>
                <option value="90">90 phút</option>
                <option value="120">120 phút</option>
                <option value="0">Không giới hạn</option>
              </select>
            </label>
          </>
        ) : (
          <>
            <div className="notice">
              <b>75 phút · 10 điểm · 01 tờ A4 viết tay</b>
            </div>
            <div className="formats">
              <div>
                <b>30 câu trắc nghiệm · 5 điểm</b>Chương 1–6, Customer Relationship Management, ấn bản 5.
              </div>
              <div>
                <b>Tự luận 1 · 3 điểm</b>Chương 3–4. Thu hút, giữ chân và phát triển khách hàng.
              </div>
              <div>
                <b>Tự luận 2 · 2 điểm</b>Triển khai, giấy phép nguồn mở, thương hiệu và cách chọn CRM cho
                doanh nghiệp.
              </div>
            </div>
            <p>
              Trình bày mỗi ý một đoạn. Kẻ bảng cho nội dung so sánh. Tự chấm theo gợi ý sau khi nộp.
            </p>
            <p className="muted">Đồng hồ vẫn chạy khi bạn rời bài. Hết 75 phút, bài tự nộp.</p>
          </>
        )}
        <p className="muted topgap">Đồng hồ vẫn chạy nếu bạn rời bài. Hết giờ, hệ thống sẽ tự nộp.</p>
      </>,
      <Button css="primary" icon="clock" run={begin}>
        Vào làm bài
      </Button>,
    )
  }
  function practice(k: string, t = 0) {
    const key = k + t
    if (db.active[key]) return resume(key)
    const modes: Record<string, [string, number[]]> = {
      errors: ['Ôn câu sai', db.errors],
      saved: ['Câu đã lưu', db.saved],
      essay: ['Luyện tự luận', essays],
      calc: ['Bài tập tính toán', calculations],
      fast: ['Luyện nhanh', shuffled(all).slice(0, t)],
      ch: [topics[t - 1], tagged(all, t)],
      tl: ['Tự luận · ' + topics[t - 1], tagged(essays, t)],
    }
    const [title, ids] = modes[k]
    if (!ids.length)
      return modal(
        title,
        <p>
          {k === 'errors'
            ? 'Khi bạn nộp bài, các câu trắc nghiệm trả lời sai sẽ có ở đây. Làm đúng trong lần nộp tiếp theo để xóa câu khỏi danh sách.'
            : 'Chọn biểu tượng dấu trang trên câu hỏi để lưu vào đây.'}
        </p>,
        <Button run={close} css="primary">
          Đã hiểu
        </Button>,
      )
    start(key, title, k === 'essay' || k === 'tl' ? [...ids] : shuffled(ids))
  }
  function start(
    key: string,
    title: string,
    ids: number[],
    exam = false,
    minutes = 0,
    code: number | null = null,
  ) {
    const now = Date.now()
    db.active[key] = {
      key,
      title,
      ids,
      exam,
      minutes,
      code,
      start: now,
      end: minutes ? now + minutes * 60000 : 0,
      answers: {},
      rubric: {},
      rated: [],
      shown: [],
      orders: ids.map((id) => (id < split ? shuffled([0, 1, 2, 3]) : [])),
      at: 0,
    }
    if (!key.startsWith('q')) save()
    resume(key)
  }
  function resume(key: string) {
    close()
    const s = db.active[key]
    if (!s) return navTo(3)
    setCurrent(s, s.at, false, s.exam ? 0 : current().page)
    go(s.at, false)
    tick()
  }
  function finish(s: Attempt, auto: boolean) {
    if (!db.active[s.key]) return
    const done: Result = Object.assign(s, { date: auto ? s.end : Date.now(), auto })
    for (const id of multiple(s)) {
      if (right(s, id)) db.errors = db.errors.filter((x) => x !== id)
      else if (answered(s, id) && !db.errors.includes(id)) db.errors.push(id)
    }
    for (const id of written(s)) if (!answered(s, id) && !s.rated.includes(id)) s.rated.push(id)
    delete db.active[s.key]
    db.done.unshift(done)
    db.done.sort((a, b) => b.date - a.date)
    save()
    return done
  }
  function tick() {
    let changed = false
    for (const s of Object.values(db.active)) {
      if (s.end && Date.now() >= s.end) {
        const done = finish(s, true)
        changed = true
        if (s === current().cur && done) {
          close()
          result(done)
        } else toast('Đã hết giờ và nộp ' + s.title)
      }
    }
    const { cur, page } = current()
    if (changed && !cur && !dialog.open) {
      if (page === 0) home()
      if (page === 3) historyView()
    }
  }
  watchTime(tick)
  function submit(s: Attempt) {
    const n = completed(s),
      missing = s.ids.length - n
    function confirm() {
      close()
      const done = finish(s, !!s.end && Date.now() >= s.end)
      if (done) result(done)
    }
    modal(
      'Nộp bài làm?',
      <>
        <p>
          Đã trả lời{' '}
          <b>
            {n}/{s.ids.length}
          </b>{' '}
          câu. {missing ? 'Còn ' + missing + ' câu bỏ trống.' : 'Bạn đã trả lời tất cả các câu.'}
        </p>
        <p className="muted">
          Sau khi nộp, bạn có thể xem lời giải{written(s).length ? ' và tự chấm tự luận' : ''}. Bạn sẽ
          không thể sửa đáp án.
        </p>
      </>,
      <>
        <Button run={close}>Làm tiếp</Button>
        <Button run={confirm} css="primary">
          Xác nhận nộp
        </Button>
      </>,
    )
  }
  function go(idx: number, persist = true) {
    const { cur: s, review, page } = current()
    if (!s || idx < 0 || idx >= s.ids.length) return
    if (!review && s.end && Date.now() >= s.end) return tick()
    setCurrent(s, idx, review, page)
    if (!review && persist) {
      s.at = idx
      save()
    }
    remember(review ? 'result/' + s.start + '/' + idx : 'resume/' + s.key)
    open(<Question s={s} idx={idx} review={review} />)
  }
  function reviewAt(idx: number) {
    const { cur, page } = current()
    if (cur) {
      setCurrent(cur, idx, true, page)
      go(idx)
    }
  }
  function Question({ s, idx, review }: { s: Attempt; idx: number; review: boolean }) {
    const refresh = useRefresh()
    const id = s.ids[idx],
      q = bank[id],
      essay = id >= split,
      show = review || s.shown.includes(id),
      order = s.orders[idx],
      a = s.answers[id],
      saved = db.saved.includes(id)
    const sample = !archive && essay ? tables[id - split] : null
    const cells = sample ? (s.tables?.[id] ?? sample.slice(1).map((row) => row.map(() => ''))) : []
    function editTable(rows: string[][]) {
      if (review) return
      if (s.end && Date.now() >= s.end) return tick()
      ;(s.tables ??= {})[id] = rows
      save()
      refresh()
    }
    const n = completed(s),
      total = s.ids.length
    function change(value: number | string) {
      if (review || (!essay && show)) return
      if (s.end && Date.now() >= s.end) return tick()
      s.answers[id] = value
      save()
      refresh()
    }
    useEffect(() => {
      function key(e: KeyboardEvent) {
        if (
          document.querySelector('dialog[open],.uit-pick[open]') ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          (e.target instanceof Element && e.target.matches('textarea,input,select'))
        )
          return
        if (e.key === 'ArrowRight') go(idx + 1)
        if (e.key === 'ArrowLeft') go(idx - 1)
        const letter = 'abcd'.indexOf(e.key.toLowerCase())
        if (letter >= 0 && !essay) change(order[letter])
      }
      document.addEventListener('keydown', key)
      return () => document.removeEventListener('keydown', key)
    })
    function leave() {
      if (review) return result(s as Result)
      if (s.key.startsWith('q') && !n && !s.shown.length) {
        delete db.active[s.key]
        save()
        return navTo(0)
      }
      navTo(s.exam ? 0 : 3)
    }
    function bookmark() {
      if (saved) db.saved = db.saved.filter((x) => x !== id)
      else db.saved.push(id)
      save()
      refresh()
    }
    function reveal() {
      if (!essay && !answered(s, id)) return toast('Chọn một đáp án trước khi xem giải thích.')
      s.shown.push(id)
      save()
      refresh()
    }
    function rate(k: number) {
      const r = s.rubric[id] || []
      s.rubric[id] = r.includes(k) ? r.filter((v) => v !== k) : r.concat(k)
      s.rated = s.rated.filter((x) => x !== id)
      save()
      refresh()
    }
    function confirmRate() {
      if (!s.rated.includes(id)) s.rated.push(id)
      save()
      const next = written(s).find((x) => !s.rated.includes(x))
      if (next !== undefined) go(s.ids.indexOf(next))
      else result(s as Result)
    }
    function pins(isEssay: boolean) {
      const cells = s.ids.map((item, i) => {
        if (isEssay !== item >= split) return null
        const filled = answered(s, item),
          mark = db.saved.includes(item)
        const status =
          (review || s.shown.includes(item)) && !isEssay && filled
            ? right(s, item)
              ? 'right'
              : 'wrong'
            : filled
              ? 'filled'
              : ''
        return (
          <button
            key={i}
            aria-label={'Câu ' + (i + 1) + (mark ? ', đã lưu' : '') + (filled ? ', đã trả lời' : '')}
            className={'square ' + status + (idx === i ? ' here' : '') + (mark ? ' mark' : '')}
            onClick={() => go(i)}
          >
            {i + 1}
          </button>
        )
      })
      return cells.some(Boolean) ? (
        <>
          <p className="muted" style={{ margin: '13px 0 8px' }}>
            {isEssay ? 'Tự luận' : 'Trắc nghiệm'}
          </p>
          <div className="pins">{cells}</div>
        </>
      ) : null
    }
    const finishScreen = () => (review ? result(s as Result) : submit(s))
    return (
      <>
        <div className="between wrapline quizhead">
          <button className="muted" onClick={leave}>
            <Icon name="prev" />
            {review ? 'Kết quả' : 'Lưu và thoát'}
          </button>
          <b>{s.title}</b>
          <div className="timer flexlabel">
            {review ? (
              'Xem lại'
            ) : s.end ? (
              <>
                <Icon name="clock" />
                <Clock end={s.end} warning="crm" />
              </>
            ) : s.exam ? (
              'Không giới hạn'
            ) : (
              'Luyện tập'
            )}
          </div>
        </div>
        <div className="layout quiz">
          <section className="panel question">
            <div className="between">
              <div className="flex">
                <b className="blue">
                  Câu {idx + 1} / {total}
                </b>
                <span className="pill">
                  {essay
                    ? archive
                      ? 'Tự luận'
                      : 'Tự luận ' + (maximum(id) === 3 ? '1' : '2') + ' · ' + maximum(id) + ' điểm'
                    : 'Trắc nghiệm'}
                </span>
              </div>
              <button
                className={'flexlabel ' + (saved ? 'amber' : 'muted')}
                aria-pressed={saved}
                onClick={bookmark}
              >
                <Icon name="save" fill={saved} />
                {saved ? 'Đã lưu' : 'Lưu câu'}
              </button>
            </div>
            <h2>{q[1]}</h2>
            {!essay ? (
              <>
                <div className="stack">
                  {order.map((v, j) => {
                    const state = show
                      ? v === 0
                        ? 'right'
                        : a === v
                          ? 'wrong'
                          : ''
                      : v === a
                        ? 'chosen'
                        : ''
                    return (
                      <button
                        key={v}
                        className={'opt ' + state}
                        aria-pressed={v === a}
                        onClick={() => change(v)}
                        disabled={show}
                      >
                        <b>{'ABCD'[j]}</b>
                        <span>{q[2 + v]}</span>
                        {show && v === a && <small className="push">Bạn chọn</small>}
                      </button>
                    )
                  })}
                </div>
                {show && (
                  <div className="explain">
                    <b className={a === 0 ? 'green' : 'red'}>
                      {a === 0 ? 'Chính xác' : a == null ? 'Chưa trả lời' : 'Chưa đúng'} · Đáp án{' '}
                      {'ABCD'[order.indexOf(0)]}
                    </b>
                    <p>{q[6]}</p>
                    <small>
                      {chapterName(+q[0])} · {topics[+q[0] - 1]}
                    </small>
                  </div>
                )}
              </>
            ) : (
              <>
                {review ? (
                  <>
                    <p className="muted">Bài của bạn</p>
                    <div className="answer">
                      {a || (!answered(s, id) ? 'Chưa viết câu trả lời.' : '')}
                    </div>
                    {sample && cells.some((row) => row.some((v) => v.trim())) && (
                      <Matrix rows={[sample[0], ...cells.filter((row) => row.some((v) => v.trim()))]} />
                    )}
                  </>
                ) : (
                  <>
                    {sample && (
                      <>
                        <p className="essaytip">
                          Mỗi ý một đoạn. Điền bảng so sánh bên dưới, sau đó giải thích và kết luận.
                        </p>
                        <div className="matrix editable">
                          <table style={{ minWidth: sample[0].length * 137 }}>
                            <thead>
                              <tr>
                                {sample[0].map((v, j) => (
                                  <th scope="col" key={j}>
                                    {v}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {cells.map((row, i) => (
                                <tr key={i}>
                                  {row.map((x, j) => (
                                    <td key={j}>
                                      <textarea
                                        maxLength={600}
                                        rows={2}
                                        aria-label={sample[0][j] + ', hàng ' + (i + 1)}
                                        placeholder={j ? '…' : 'Ý ' + (i + 1)}
                                        value={x}
                                        onChange={(event) => {
                                          const next = cells.map((r) => [...r])
                                          next[i][j] = event.currentTarget.value
                                          editTable(next)
                                        }}
                                      />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="between wrapline">
                          <small>Trên điện thoại, vuốt ngang để xem đủ cột.</small>
                          {cells.length < 10 && (
                            <button
                              className="blue"
                              onClick={() => editTable([...cells, sample[0].map(() => '')])}
                            >
                              + Thêm hàng
                            </button>
                          )}
                        </div>
                        <h3 className="topgap">Phần trình bày</h3>
                      </>
                    )}
                    <textarea
                      id="essay"
                      aria-label="Bài tự luận"
                      maxLength={12000}
                      value={a ?? ''}
                      placeholder="Viết bài tự luận của bạn ở đây…"
                      onChange={(e) => change(e.target.value)}
                    />
                    <small id="length">{String(a ?? '').length} / 12.000 ký tự · Tự động lưu</small>
                  </>
                )}
                {show && (
                  <div className="explain">
                    <h3>Gợi ý trả lời · {maximum(id)} điểm</h3>
                    {sample && (
                      <>
                        <p className="muted topgap">Bảng so sánh tham khảo</p>
                        <Matrix rows={sample} />
                      </>
                    )}
                    <p className="muted">
                      {review
                        ? !answered(s, id)
                          ? 'Câu bỏ trống được 0 điểm. Bạn có thể đọc các ý tham khảo bên dưới.'
                          : 'Đánh dấu mỗi ý bạn đã trình bày đúng, sau đó lưu điểm. Mỗi ý được ' +
                            (archive ? '0,25' : '0,5') +
                            ' điểm.'
                        : 'Đối chiếu từng ý. Bạn có thể tự chấm sau khi nộp bài.'}
                    </p>
                    {q.slice(2).map((x, k) =>
                      review ? (
                        <label key={k} className="check">
                          <input
                            type="checkbox"
                            checked={!!s.rubric[id]?.includes(k)}
                            disabled={!answered(s, id)}
                            onChange={() => rate(k)}
                          />
                          <span>{x}</span>
                        </label>
                      ) : (
                        <p key={k}>
                          <b>{k + 1}.</b> {x}
                        </p>
                      ),
                    )}
                    {review && (
                      <div className="between wrapline">
                        <b className="blue" id="points">
                          {fmt(points(s, id))} / {maximum(id)} điểm
                        </b>
                        {s.rated.includes(id) ? (
                          <span className="green">Đã lưu điểm</span>
                        ) : (
                          <Button run={confirmRate} css="primary" icon="check">
                            Lưu điểm
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
            <div className="actions between">
              <button className="btn" onClick={() => go(idx - 1)} disabled={!idx}>
                <Icon name="prev" /> Trước
              </button>
              {!show && !s.exam && (
                <Button run={reveal} css="blue">
                  {essay ? 'Xem gợi ý' : 'Giải thích'}
                </Button>
              )}
              {idx === total - 1 ? (
                <Button run={finishScreen} css="primary">
                  {review ? 'Kết quả' : 'Nộp bài'}
                </Button>
              ) : (
                <Button run={() => go(idx + 1)} css="primary">
                  Câu sau
                  <Icon name="go" />
                </Button>
              )}
            </div>
          </section>
          <aside className="panel sticky" id="side">
            <div className="between">
              <b>{review ? 'Đã trả lời' : 'Tiến độ làm bài'}</b>
              <b className="blue">
                {n}/{total}
              </b>
            </div>
            <div className="meter">
              <div style={{ width: (100 * n) / total + '%' }} />
            </div>
            {pins(false)}
            {pins(true)}
            <small className="topgap flexlabel">
              Viền kép là câu hiện tại. Chấm vàng là câu đã lưu.
            </small>
            <div className="topgap">
              <Button run={finishScreen} css="primary wide" icon={review ? 'chart' : 'check'}>
                {review ? 'Về kết quả' : 'Nộp bài'}
              </Button>
            </div>
          </aside>
        </div>
      </>
    )
  }
  function result(s: Result) {
    remember('result/' + s.start)
    setCurrent(s, 0, true, 3)
    const m = multiple(s),
      e = written(s),
      n = correct(s),
      blank = m.filter((id) => !answered(s, id)).length,
      ready = complete(s),
      wrong = m.filter((id) => !right(s, id))
    const status = s.exam
      ? ready
        ? fmt(score(s)) + ' / 10 điểm'
        : fmt(objective(n)) + ' / ' + (archive ? 7 : 5) + ' điểm trắc nghiệm'
      : m.length
        ? Math.round((100 * n) / m.length) + '% trắc nghiệm đúng'
        : ready
          ? fmt(essayScore(s)) + ' / ' + maxWritten(s) + ' điểm tự luận'
          : 'Chờ tự chấm'
    open(
      <div className="slim">
        <div className="between wrapline">
          <button className="muted" onClick={() => navTo(3)}>
            <Icon name="prev" /> Lịch sử
          </button>
          <button className="blue" onClick={() => navTo(0)}>
            Danh sách đề thi
          </button>
        </div>
        <div className="panel topgap">
          <div className="between wrapline">
            <h3>{s.title}</h3>
            <span className="muted flexlabel">
              <Icon name="clock" />
              {duration(Math.floor((s.date - s.start) / 1000))}
            </span>
          </div>
          {s.auto && <p className="notice topgap">Đã hết giờ. Bài đã được nộp tự động.</p>}
          <h1 className="topgap blue">{status}</h1>
          <p className="muted">{summary(s)}</p>
          {m.length > 0 && (
            <div className="kpi">
              <div>
                <b className="green">{n}</b>Đúng
              </div>
              <div>
                <b className="red">{m.length - n - blank}</b>Sai
              </div>
              <div>
                <b>{blank}</b>Bỏ trống
              </div>
            </div>
          )}
          {e.length > 0 && (
            <div className="notice topgap">
              <b>Tự luận</b>
              <p>
                {!ready
                  ? 'Chọn từng ý đạt được rồi lưu điểm để hoàn tất kết quả.'
                  : 'Chọn câu để xem lại gợi ý và điều chỉnh điểm.'}{' '}
                Câu bỏ trống được 0 điểm.
              </p>
              <div className="flex wrapline topgap">
                {e.map((id) => (
                  <Button
                    key={id}
                    run={() => reviewAt(s.ids.indexOf(id))}
                    css={s.rated.includes(id) ? '' : 'primary'}
                  >
                    Câu {s.ids.indexOf(id) + 1} ·{' '}
                    {s.rated.includes(id) ? fmt(points(s, id)) + ' đ' : 'Tự chấm'}
                  </Button>
                ))}
              </div>
            </div>
          )}
          <div className="actions">
            <Button run={() => reviewAt(0)} css={ready ? 'primary' : ''} icon="paper">
              Xem lại bài
            </Button>
            {wrong.length > 0 && (
              <Button run={() => reviewAt(s.ids.indexOf(wrong[0]))}>
                Đến câu sai hoặc trống đầu tiên
              </Button>
            )}
            {s.exam && (
              <Button run={() => prepare(s.code ?? -1)} icon="repeat">
                Thi lại
              </Button>
            )}
          </div>
        </div>
        {m.length > 0 && (
          <section className="panel topgap">
            <h3>Kết quả theo chủ đề</h3>
            <p className="muted">Chọn một chủ đề để xem lại câu sai hoặc câu đầu tiên của chủ đề.</p>
            {topics.map((x, j) => {
              const a = tagged(m, j + 1)
              if (!a.length) return null
              const v = a.filter((id) => right(s, id)).length,
                first = a.find((id) => !right(s, id)) ?? a[0]
              return (
                <button key={j} className="line" onClick={() => reviewAt(s.ids.indexOf(first))}>
                  {x}
                  <span className={'push ' + (v === a.length ? 'green' : 'red')}>
                    {v}/{a.length}
                  </span>
                  <Icon name="go" />
                </button>
              )
            })}
          </section>
        )}
      </div>,
    )
  }
  function historyView(keepRoute = false) {
    if (!keepRoute) remember('history')
    const active = Object.values(db.active)
    open(
      <section className="slim">
        <div className="page">
          <h1>Lịch sử làm bài</h1>
          <p className="muted">
            {signed
              ? 'Tiến độ và kết quả theo tài khoản Google.'
              : 'Tiến độ và kết quả lưu trên trình duyệt này.'}
          </p>
        </div>
        <div className="stack">
          {active.length > 0 && <h3>Đang làm</h3>}
          {active.map((s) => (
            <div key={s.key} className="panel between wrapline">
              <div>
                <b>{s.title}</b>
                <p className="muted">
                  {completed(s)}/{s.ids.length} câu đã trả lời
                </p>
              </div>
              <Button run={() => resume(s.key)} css="primary">
                Tiếp tục
              </Button>
            </div>
          ))}
          {db.done.length > 0 && <h3>Đã nộp</h3>}
          {db.done.map((s) => (
            <div key={s.start} className="panel between wrapline">
              <div>
                <small>
                  {new Date(s.date).toLocaleString('vi-VN')} · {s.exam ? 'Thi thử' : 'Luyện tập'}
                  {s.auto ? ' · Hết giờ' : ''}
                </small>
                <h3>
                  {s.title} {s.exam && complete(s) ? ' · ' + fmt(score(s)) + '/10' : ''}
                </h3>
                <p className="muted">{summary(s)}</p>
              </div>
              <Button run={() => result(s)} icon="go">
                {complete(s) ? 'Kết quả' : 'Tự chấm'}
              </Button>
            </div>
          ))}
          {!active.length && !db.done.length && (
            <div className="panel empty">
              <Icon name="book" />
              <h3>Bạn chưa làm bài nào</h3>
              <p className="muted">Làm một đề thi thử để theo dõi kết quả tại đây.</p>
              <Button run={() => navTo(0)} css="primary">
                Chọn đề thi
              </Button>
            </div>
          )}
        </div>
      </section>,
    )
  }
  return {
    quick,
    prepare,
    practice,
    complete,
    score,
    start,
    resume,
    go,
    reviewAt,
    result,
    historyView,
    tick,
  }
}
