import { useEffect, useState, type ReactNode } from 'react'
import { Board, type Stroke } from './Board'
import { Clock, mount, outlet, pad, range, remaining, showDialog, useRefresh, watchTime } from './shared'
type Attempt = {
  end: number
  closed: boolean
  ticks: boolean[]
  pos: number
  seen: boolean[]
  scored: boolean
  expired?: boolean
}
type Question = {
  id: string
  t: number
  topic: string
  ref: string
  i?: number
  q?: string
  a?: string[]
  img?: string
  note?: string
}
type Paper = {
  title: string
  story: string
  seq: string
  english: string
  layers: string[][]
  external: [number, string, string][]
  actors: string[]
  uc: string[][]
  rel: unknown[]
  cl: string[][]
  parts: string[]
  desc: string
}
type Props = {
  db: {
    exam: Record<number, Attempt>
    draft: Record<string, string>
    marks: Record<string, number>
    done: Record<string, number>
  }
  cases: Paper[]
  bank: Question[]
  types: string[]
  icons: string[]
  ico: Record<string, string>
  checks: string[][]
  essayEn: string[]
  questions: Question[]
  examQ: (i: number, t: number) => Question
  boardData: (id: string) => Stroke[]
  eraseBoard: (id: string) => void
  sref: (i: number) => string
  relText: (c: Paper) => string
  classLinks: (c: Paper) => string
  diagram: (q: Question) => string
  tips: (i: number, t: number) => string[]
  main: HTMLElement
  modal: HTMLDialogElement
  key: string
  save: () => void
  go: (path: string) => void
  route: () => string[]
  header: () => void
  memory: () => boolean
  pool: () => Question[]
  printPage: (i: number) => void
  toast: (s: string) => void
  render: () => void
}
const grade = (e: Attempt) => e.ticks.filter(Boolean).length / 2
const points = (e: Attempt, i: number) => e.ticks.slice(4 * i, 4 * i + 4).filter(Boolean).length / 2
function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="table">
      <table>
        <tbody>
          {rows.map(([name, value], i) => (
            <tr key={i}>
              <th scope="row">{name}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function designExam({
  db,
  cases,
  bank,
  types,
  icons,
  ico,
  checks,
  essayEn,
  questions,
  examQ,
  boardData,
  eraseBoard,
  sref,
  relText,
  classLinks,
  diagram,
  tips,
  main,
  modal,
  key,
  save,
  go,
  route,
  header,
  memory,
  pool,
  printPage,
  toast,
  render,
}: Props) {
  // Only authored SVG paths and diagrams from this subject's local library use markup.
  // Answers, notes and labels from the user's store are always rendered as text.
  function I({ name, size = 19, filled = false }: { name: string; size?: number; filled?: boolean }) {
    return (
      <svg
        width={size}
        height={size}
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
        strokeLinecap="round"
        dangerouslySetInnerHTML={{ __html: ico[name] }}
      />
    )
  }
  function Btn({
    act,
    css = 'btn',
    run,
    children,
    disabled = false,
  }: {
    act: string
    css?: string
    run?: () => void
    children: ReactNode
    disabled?: boolean
  }) {
    return (
      <button
        type="button"
        data-act={act}
        className={css}
        disabled={disabled}
        onClick={run ? () => run() : undefined}
      >
        {children}
      </button>
    )
  }
  const close = () => modal.close()
  function pop(title: string, children: ReactNode, wide = false) {
    showDialog(
      modal,
      <>
        <div className="row">
          <h2>{title}</h2>
          <button className="ib" aria-label="Đóng" title="Đóng" data-act="close" onClick={close}>
            <I name="x" />
          </button>
        </div>
        {children}
      </>,
      wide,
    )
  }
  function Back({ to, children }: { to: string; children: ReactNode }) {
    return (
      <Btn act={'go:' + to} css="text" run={() => go(to)}>
        <I name="back" size={16} /> {children}
      </Btn>
    )
  }
  function Flag({ id }: { id: string }) {
    const refresh = useRefresh(),
      active = !!db.marks[id],
      title = active ? 'Bỏ lưu' : 'Lưu lại'
    function toggle() {
      if (active) delete db.marks[id]
      else db.marks[id] = 1
      save()
      header()
      refresh()
      toast(!active ? 'Đã lưu để ôn lại' : 'Đã bỏ lưu')
    }
    return (
      <button
        type="button"
        className={'ib' + (active ? ' on' : '')}
        data-act={'mark:' + id}
        aria-label={title}
        title={title}
        onClick={toggle}
      >
        <I name="bookmark" filled={active} />
      </button>
    )
  }
  function start(i: number) {
    if (db.exam[i] && !db.exam[i].closed) return go('run/' + i)
    db.exam[i] = {
      end: Date.now() + 5400000,
      closed: false,
      ticks: [],
      pos: 0,
      seen: [true],
      scored: false,
    }
    for (const t of range(5)) {
      const id = 'x' + i + '-' + t
      delete db.draft[id]
      eraseBoard(id)
    }
    save()
    close()
    go('run/' + i)
  }
  function submit(i: number, expired = false) {
    const e = db.exam[i]
    if (!e || e.closed) return
    e.closed = true
    e.expired = expired || !remaining(e.end)
    e.pos = 0
    save()
    close()
    if (e.expired) toast('Đã hết 90 phút. Bài đã được lưu.')
    if (route()[0] === 'run' && +route()[1] === i) go('review/' + i)
    else render()
  }
  function checkExpired() {
    let changed = false
    for (const e of Object.values(db.exam)) {
      if (!e.closed && !remaining(e.end)) {
        e.closed = true
        e.expired = true
        e.pos = 0
        changed = true
      }
    }
    if (changed) save()
  }
  watchTime(() => {
    for (const [id, e] of Object.entries(db.exam)) {
      if (!e.closed && !remaining(e.end)) {
        submit(Number(id), true)
        break
      }
    }
  })
  function confirmSubmit(i: number) {
    const e = db.exam[i]
    pop(
      'Nộp bài thi thử?',
      <>
        <p>
          Bạn đã mở {e.seen.filter(Boolean).length}/5 câu. Sau khi nộp, bạn có thể xem từng sơ đồ và tự
          chấm theo thang 10.
        </p>
        <div className="actions">
          <Btn act="confirm" run={() => submit(i)}>
            Nộp và xem lời giải
          </Btn>
          <Btn act="close" run={close} css="btn outline">
            Làm tiếp
          </Btn>
        </div>
      </>,
    )
  }
  function saveScore(e: Attempt) {
    e.scored = true
    save()
    pop(
      'Đã lưu điểm ' + grade(e).toLocaleString('vi') + '/10',
      <>
        <p>Điểm dựa trên các ý bạn tự đánh dấu. Bạn có thể tiếp tục chỉnh từng câu.</p>
        <Table rows={types.slice(0, 5).map((s, k) => [s, points(e, k) + ' / 2'])} />
        <div className="actions">
          <Btn act="go:home" run={() => go('home')}>
            Về bộ đề
          </Btn>
          <Btn act="close" css="btn outline" run={close}>
            Xem lại
          </Btn>
        </div>
      </>,
    )
  }
  function QuestionText({ q }: { q: Question }) {
    if (q.q) return <h3>{q.q}</h3>
    const i = q.i!,
      t = q.t,
      c = cases[i]
    const heads = [
      i
        ? 'Vẽ kiến trúc theo bảng thành phần. Đặt dịch vụ ngoài đúng biên và chỉ chiều kết nối.'
        : 'Biểu diễn hệ thống theo Layer Architecture, Component hoặc Deployment Diagram. Bảng sau mô tả các tầng logic.',
      'Vẽ sơ đồ ca sử dụng có ranh giới, tác nhân và các mối quan hệ theo đặc tả.',
      'Vẽ sơ đồ lớp. Thể hiện tên, thuộc tính, phương thức, loại liên kết và bội số. Ghi rõ giả định nếu thiếu dữ kiện.',
      'Vẽ sơ đồ tuần tự cho chức năng “' +
        c.seq +
        '”. Ghi tên lời gọi, phản hồi và điều kiện theo luồng.',
    ]
    const intro = [
      'Draw a system architecture diagram with the specified layers and components.',
      'Draw a use case diagram for the actors and requirements below.',
      'Model the classes, attributes, operations, relationships and multiplicities.',
      'Draw a sequence diagram showing calls, returns and any required alternatives.',
    ]
    return (
      <>
        <h3>{t === 4 ? bank[i].q : heads[t]}</h3>
        <details className="en">
          <summary>English prompt</summary>
          <p lang="en">{t === 4 ? essayEn[i] : c.english + ' ' + intro[t]}</p>
        </details>
        {t === 4 && i === 1 && (
          <p className="callout">
            OnTap2 dừng ở câu 4. Câu tự luận này được biên soạn thêm để luyện đủ 10 điểm.
          </p>
        )}
        {t === 0 && (
          <>
            <Table
              rows={[
                ...c.layers.map(([s, ...v]): [string, string] => [s, v.join(' · ')]),
                ...c.external.map(([j, n, x]): [string, string] => [
                  'Đối tác',
                  n + ' kết nối với ' + x + ' ở ' + c.layers[j][0],
                ]),
              ]}
            />
            {i === 6 && <p>Mỗi vi dịch vụ sở hữu riêng cơ sở dữ liệu tương ứng.</p>}
          </>
        )}
        {t === 1 && (
          <>
            <Table
              rows={c.actors.map((s, j) => [
                s,
                c.uc
                  .filter(([who]) => who.includes(String(j > 2 ? 0 : j)))
                  .map((u) => u[1])
                  .join(', '),
              ])}
            />
            {c.rel.length ? (
              <>
                <p>
                  <b>Ràng buộc của đề</b>
                </p>
                <ul>
                  {relText(c)
                    .split(' • ')
                    .map((x, j) => (
                      <li key={j}>{x}</li>
                    ))}
                </ul>
              </>
            ) : (
              <p>
                Biểu diễn đủ các vai trò, kể cả khi có quyền trùng nhau. Không cần tự thêm include hay
                extend.
              </p>
            )}
          </>
        )}
        {t === 2 && (
          <>
            <Table
              rows={c.cl.map(([, n, a, m]) => [
                n,
                [a.replaceAll(',', ', '), m.replaceAll(',', ', ')].filter(Boolean).join(' · '),
              ])}
            />
            <p>
              <b>Quy tắc liên kết</b>
            </p>
            <p>
              {i === 0
                ? 'Mỗi khách có một hoặc nhiều giỏ và một hoặc nhiều đơn. Giỏ và đơn chứa sản phẩm. Theo dõi tồn ở cửa hàng. Hệ thống xử lý thanh toán cho đơn. Khách dùng Website hoặc MobileApp và có thể liên hệ hỗ trợ.'
                : i === 1
                  ? 'Host, Customer, Admin kế thừa User. Khách có nhiều đơn, mỗi đơn có nhiều sản phẩm. Host có nhiều phiên. Mỗi phiên có đúng một phòng chat, mỗi phòng chứa nhiều tin nhắn.'
                  : classLinks(c)}
            </p>
          </>
        )}
        {t === 3 && (
          <Table
            rows={[
              ['Lifelines', c.parts.join(' · ')],
              ['Kịch bản', c.desc],
            ]}
          />
        )}
      </>
    )
  }
  function Answer({ q }: { q: Question }) {
    const steps = q.a || (!q.img ? tips(q.i!, q.t) : [])
    if (q.a)
      return (
        <ol className="steps">
          {steps.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ol>
      )
    const svg = diagram(q)
    function zoom() {
      pop(
        q.topic,
        <>
          <div className="pan" dangerouslySetInnerHTML={{ __html: svg }} />
          <p className="tiny">Cuộn để xem toàn hình. Có thể phóng to thêm bằng trình duyệt.</p>
        </>,
        true,
      )
    }
    return (
      <>
        <div className="fig">
          <div
            className="diagram-source"
            style={{ display: 'contents' }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <Btn act={'zoom:' + q.id} css="mini" run={zoom}>
            <I name="zoom" size={16} /> Phóng to
          </Btn>
        </div>
        {q.img ? (
          <p>{q.note}</p>
        ) : (
          <ol className="steps">
            {steps.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ol>
        )}
      </>
    )
  }
  function Draft({ q, id, attempt }: { q: Question; id: string; attempt?: Attempt }) {
    const read = !!attempt?.closed,
      note = db.draft[id] || '',
      refresh = useRefresh()
    const hasBoard = q.t < 4 || !!q.img,
      strokes = hasBoard ? boardData(id) : []
    const locked = () => !!attempt && (attempt.closed || !remaining(attempt.end))
    function draw() {
      pop(
        read ? 'Hình đã vẽ' : 'Bảng vẽ nháp',
        <Board
          storageKey={key + '.' + id}
          strokes={strokes}
          read={read}
          locked={locked}
          topic={q.topic}
          changed={refresh}
          close={close}
        >
          {q.i !== undefined && <p className="lead">{cases[q.i].story}</p>}
          <QuestionText q={q} />
        </Board>,
        true,
      )
    }
    return (
      <>
        <label className="scratch">
          <span>
            <I name="pen" size={16} /> {read ? 'Bài ghi của bạn' : 'Ghi nháp'}
            <small>{read ? '' : memory() ? 'Chỉ giữ trong phiên' : 'Tự lưu trên máy'}</small>
          </span>
          {read ? (
            <p className="pre">{note || 'Không có ghi chú. Đối chiếu với bài vẽ trên giấy.'}</p>
          ) : (
            <textarea
              rows={4}
              data-note={id}
              placeholder="Vẽ sơ đồ trên giấy. Ghi lại tên lớp, bội số, luồng hoặc viết câu trả lời ở đây…"
              value={note}
              onChange={(e) => {
                if (locked()) return
                db.draft[id] = e.target.value
                save()
                refresh()
              }}
            />
          )}
        </label>
        {hasBoard && (!read || strokes.length > 0) && (
          <Btn act={(read ? 'see:' : 'board:') + id} css="text drawLink" run={draw}>
            <I name="pen" size={17} />
            {read ? ' Xem hình đã vẽ' : strokes.length ? ' Mở lại hình nháp' : ' Vẽ sơ đồ nháp'}
          </Btn>
        )}
      </>
    )
  }
  function Practice({ q, from }: { q: Question; from: string }) {
    const [shown, setShown] = useState(false),
      [rate, setRate] = useState(0)
    const arr = pool(),
      n = arr.indexOf(q),
      next =
        n >= 0 && arr.length > 1
          ? arr[(n + 1) % arr.length]
          : questions[(questions.indexOf(q) + 1) % questions.length]
    function setDone(value: number) {
      db.done[q.id] = value
      save()
      toast(value === 1 ? 'Đã ghi nhận bài đã nắm' : 'Đã thêm vào mục Cần ôn lại')
      setRate(value)
    }
    useEffect(() => {
      if (shown) document.getElementById('solution')?.scrollIntoView({ block: 'start' })
    }, [shown])
    return (
      <div className="narrow">
        <div className="row">
          <Back to={from}>
            {from === 'learn'
              ? 'Danh sách bài'
              : from === 'saved'
                ? 'Đã lưu'
                : from === 'refs'
                  ? 'Tài liệu'
                  : from.startsWith('paper')
                    ? 'Tổng quan đề'
                    : 'Bộ đề thi'}
          </Back>
          <Flag id={q.id} />
        </div>
        <div className="row smallline">
          <span className="pill">{types[q.t]}</span> {q.ref}
        </div>
        <h1>{q.topic}</h1>
        {q.i !== undefined && <p className="lead">{cases[q.i].story}</p>}
        <div className="panel pad">
          <QuestionText q={q} />
          <Draft id={q.id} q={q} />
          <div className="actions">
            <Btn act="solve" run={() => setShown(!shown)}>
              <I name="book" />
              {shown ? ' Ẩn lời giải' : ' Xem lời giải'}
            </Btn>
            <Btn act={'go:study/' + next.id} run={() => go('study/' + next.id)} css="btn outline">
              Bài tiếp <I name="arrow" />
            </Btn>
          </div>
        </div>
        <div id="solution">
          {shown && (
            <section className="panel pad answer">
              <h2>{q.img && q.img !== 'mvc' ? 'Bài làm của bạn' : 'Lời giải tham khảo'}</h2>
              <Answer q={q} />
              <div className="actions">
                <Btn act="rate:1" run={() => setDone(1)} css={rate === 2 ? 'btn outline' : 'btn'}>
                  <I name="check" /> Đã nắm
                </Btn>
                <Btn act="rate:2" run={() => setDone(2)} css={rate === 2 ? 'btn' : 'btn outline'}>
                  <I name="repeat" /> Cần ôn lại
                </Btn>
              </div>
            </section>
          )}
        </div>
      </div>
    )
  }
  function Paper({ i }: { i: number }) {
    const c = cases[i],
      e = db.exam[i],
      run = e && !e.closed
    const path = (run ? 'run/' : 'review/') + i
    function redo() {
      pop(
        'Làm lại đề ' + pad(i + 1),
        <>
          <p>Lần làm mới sẽ thay phần nháp và điểm cũ của riêng đề này.</p>
          <div className="actions">
            <Btn act={'start:' + i} run={() => start(i)}>
              Bắt đầu lại
            </Btn>
            <Btn act="close" run={close} css="btn outline">
              Giữ bài cũ
            </Btn>
          </div>
        </>,
      )
    }
    return (
      <>
        <Back to="home">Bộ đề thi</Back>
        <div className="layout split">
          <div>
            <div className="row smallline">
              Đề {pad(i + 1)} <span className="pill">{sref(i)}</span>
              <Flag id={'e' + i} />
            </div>
            <h1>{c.title}</h1>
            <p className="lead">{c.story}</p>
            <p className="dim">
              {i === 1
                ? 'Bốn câu vẽ bám OnTap2. Câu 5 do trang bổ sung.'
                : i === 0
                  ? 'Diễn giải năm câu từ OnTap1. Tên thành phần và các ràng buộc chính được giữ lại.'
                  : 'Đề tự luyện theo cấu trúc trong Bài 7.'}
            </p>
            <div className="panel">
              {range(5).map((t) => (
                <Btn key={t} act={'practice:' + i + ',' + t} css="qrow demo">
                  <span className={'badge c' + t}>
                    <I name={icons[t]} size={23} />
                  </span>
                  <div>
                    <small>Câu {t + 1} · 2 điểm</small>
                    <strong>
                      {t === 4 ? bank[i].topic : t === 3 ? 'Tuần tự • ' + c.seq : types[t]}
                    </strong>
                  </div>
                  <span>Luyện riêng</span>
                  <I name="next" size={18} />
                </Btn>
              ))}
            </div>
          </div>
          <aside className="panel startbox">
            <h2>{run ? 'Đang làm' : e ? 'Bài đã nộp' : 'Thi thử'}</h2>
            <p>
              {run
                ? 'Đồng hồ vẫn chạy khi rời trang.'
                : e
                  ? e.scored
                    ? 'Điểm tự chấm gần nhất'
                    : 'Xem đáp án và tự chấm theo từng ý.'
                  : 'Chuẩn bị giấy vẽ và bút. Có thể ghi nháp ngay trong từng câu.'}
            </p>
            <div className="watch">
              <I name="time" size={28} />
              {run ? (
                <b>
                  <Clock end={e.end} id="timer" />
                </b>
              ) : e ? (
                e.scored ? (
                  grade(e) + '/10'
                ) : (
                  'Đã nộp'
                )
              ) : (
                '90 phút'
              )}
            </div>{' '}
            <Btn act={e ? 'go:' + path : 'start:' + i} run={() => (e ? go(path) : start(i))}>
              {run ? 'Tiếp tục làm bài' : e ? 'Xem và tự chấm' : 'Bắt đầu tính giờ'}
              <I name="arrow" />
            </Btn>
            {e?.closed && (
              <Btn act={'redo:' + i} css="btn outline" run={redo}>
                <I name="repeat" /> Làm lại đề
              </Btn>
            )}
            <Btn act={'print:' + i} css="btn outline" run={() => printPage(i)}>
              <I name="print" /> In đề trắng
            </Btn>
            <p className="tiny">
              Bài thi tự nộp khi hết giờ. Nếu đóng trang, đồng hồ vẫn tính và kết quả được cập nhật khi
              mở lại. Đáp án và thang điểm gợi ý sẽ hiện sau khi nộp. Các bài luyện riêng có thể xem lời
              giải ngay.
            </p>
          </aside>
        </div>
      </>
    )
  }
  function Exam({ i }: { i: number }) {
    const e = db.exam[i],
      c = cases[i],
      t = e.pos,
      done = e.closed,
      q = examQ(i, t),
      self = q.a || checks[t],
      refresh = useRefresh()
    function move(k: number) {
      if (!done && !remaining(e.end)) return submit(i, true)
      e.pos = k
      e.seen[k] = true
      save()
      refresh()
      scrollTo(0, 0)
    }
    const endButton = (
      <Btn act={done ? 'score' : 'submit'} run={() => (done ? saveScore(e) : confirmSubmit(i))}>
        {done ? 'Lưu điểm' : 'Nộp bài'}
      </Btn>
    )
    return (
      <>
        <div className="row examtop">
          <Back to={'paper/' + i}>
            Đề {pad(i + 1)} • {c.title}
          </Back>
          {done ? (
            <span className="pill ok">{e.expired ? 'Đã hết giờ' : 'Đã nộp'}</span>
          ) : (
            <div className="watch countDown">
              <I name="clock" /> <Clock end={e.end} id="timer" />
            </div>
          )}
        </div>
        <div className="take">
          <aside className="panel sheet">
            <h3>{done ? 'Tự chấm bài' : 'Phiếu làm bài'}</h3>
            <div className="qnav">
              {types.slice(0, 5).map((s, k) => (
                <Btn key={k} act={'pos:' + k} run={() => move(k)} css={k === t ? 'active' : ''}>
                  <b>{k + 1}</b>
                  <span>{s}</span>
                  {done ? (
                    <small className="per">{points(e, k)}</small>
                  ) : e.seen[k] ? (
                    <I name="check" size={14} />
                  ) : null}
                </Btn>
              ))}
            </div>
            {done ? (
              <>
                <strong className="total">{grade(e).toLocaleString('vi')} / 10</strong>
                <p className="tiny">Mỗi ý chọn được 0,5 điểm. Đây là thang gợi ý để tự chấm.</p>
              </>
            ) : (
              <p className="tiny">Dấu ✓ là câu đã mở. Thời gian vẫn chạy khi bạn rời trang.</p>
            )}
            {endButton}
          </aside>
          <article className="panel pad" key={t}>
            <div className="row smallline">
              {'Câu ' + (t + 1) + ' / 5 \u00a0 · \u00a0 ' + types[t] + ' '}
              <span className="pill">2 điểm</span>
            </div>
            <p>{c.story}</p>
            <QuestionText q={q} />
            <Draft id={'x' + i + '-' + t} attempt={e} q={q} />
            {done && (
              <div className="answer">
                <h2>Lời giải tham khảo</h2>
                <p className="tiny">{q.ref}</p>
                <Answer q={q} />
                <div className="grading">
                  <h3>Đánh dấu những ý bạn làm đúng</h3>
                  {self.map((v, k) => (
                    <label key={k}>
                      <input
                        type="checkbox"
                        data-tick={t * 4 + k}
                        checked={!!e.ticks[t * 4 + k]}
                        onChange={(event) => {
                          e.ticks[t * 4 + k] = event.target.checked
                          save()
                          refresh()
                        }}
                      />
                      <span>{q.a ? 'Ý ' + (k + 1) + ' · ' + v : v}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="row navbottom">
              <Btn act={'pos:' + (t - 1)} run={() => move(t - 1)} css="btn outline" disabled={!t}>
                <I name="back" /> Câu trước
              </Btn>
              {t < 4 ? (
                <Btn act={'pos:' + (t + 1)} run={() => move(t + 1)}>
                  Câu tiếp <I name="arrow" />
                </Btn>
              ) : (
                endButton
              )}
            </div>
          </article>
        </div>
      </>
    )
  }
  function show(content: ReactNode) {
    main.innerHTML = outlet
    mount(content)
  }
  return {
    grade,
    checkExpired,
    paper: (i: number) => show(<Paper i={i} />),
    exam: (i: number) => show(<Exam i={i} />),
    study: (q: Question, from: string) => show(<Practice q={q} from={from} />),
  }
}
