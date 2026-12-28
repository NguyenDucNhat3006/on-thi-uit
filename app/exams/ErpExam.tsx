import { useState, type ReactNode } from 'react'
import { remaining, shuffled, useRefresh, watchTime, pad } from './shared'

type Question = [number, string, string, string, string, string, string]
type Practice = { ids: number[]; i: number; ans: Record<number, number>; opts: Record<number, number[]> }
type Attempt = Practice & {
  split: boolean
  end: number
  name: string
  c: number
  flags: Record<number, boolean>
  text: string
  marks: boolean[]
}
type Result = Attempt & { n: number; total: number; date: string; auto: boolean; checked?: boolean }
type Props = {
  D: { q: Question[]; papers: number[][]; t: string[]; cases: string[][] }
  S: {
    live?: Attempt
    history: Result[]
    seen: Record<number, number>
    wrong: Record<number, number>
    stars: Record<number, number>
  }
  shortAnswers: string[][]
  mini: [string, number[]][]
  ids: (topic: number) => number[]
  save: () => void
  frame: (page: number, content: ReactNode, path?: string) => void
  showResult: (i: number) => void
  quiz: () => void
  setPractice: (p: Practice) => void
  drawPractice: () => void
  savePractice: () => void
}
function Row({ children }: { children: ReactNode }) {
  return <div className="row">{children}</div>
}
const count = (obj: object) => Object.keys(obj).length
export function erpExam({
  S,
  D,
  shortAnswers,
  mini,
  ids,
  save,
  frame,
  showResult,
  quiz,
  setPractice,
  drawPractice,
  savePractice,
}: Props) {
  function open(content: ReactNode, page = 6, path?: string) {
    frame(page, content, path)
  }
  function track(id: number, answer?: number) {
    S.seen[id] = 1
    if (answer === 2) delete S.wrong[id]
    else S.wrong[id] = answer || 0
  }
  function options(list: number[]): Practice {
    return {
      ids: list,
      i: 0,
      ans: {},
      opts: Object.fromEntries(list.map((id) => [id, shuffled([2, 3, 4, 5])])),
    }
  }
  function startPractice(list: number[], n = list.length) {
    if (!list.length) return alert('Không có câu nào trong mục này.')
    setPractice(options(shuffled(list).slice(0, n)))
    drawPractice()
  }
  function Card({
    id,
    p,
    done,
    live,
    onChange,
  }: {
    id: number
    p: Practice
    done: boolean
    live?: Attempt
    onChange?: () => void
  }) {
    const refresh = useRefresh()
    const q = D.q[id],
      selected = p.ans[id]
    function toggle() {
      if (live) {
        if (expired(live)) return
        if (live.flags[id]) delete live.flags[id]
        else live.flags[id] = true
      } else if (S.stars[id]) delete S.stars[id]
      else S.stars[id] = 1
      save()
      refresh()
      onChange?.()
    }
    function choose(value: number) {
      if (done || (live && expired(live))) return
      p.ans[id] = value
      if (!live) {
        track(id, value)
        savePractice()
      }
      save()
      onChange?.()
    }
    return (
      <article>
        <Row>
          <span className="tag">{q[0] === 7 ? 'Mở rộng' : D.t[q[0]]}</span>
          <button data-erp={live ? 'flag' : 'star'} onClick={toggle}>
            {live ? (live.flags[id] ? 'Bỏ cờ' : 'Gắn cờ') : S.stars[id] ? '★ Đã lưu' : '☆ Lưu câu'}
          </button>
        </Row>
        <h3>{q[1]}</h3>
        {p.opts[id].map((j, k) => (
          <label key={j} className={done ? (j === 2 ? 'good' : j === selected ? 'bad' : '') : ''}>
            <input
              type="radio"
              name={'a' + id}
              checked={selected === j}
              disabled={done}
              onChange={() => choose(j)}
            />{' '}
            {'ABCD'[k]}. {q[j]}
          </label>
        ))}
        {done && (
          <div className={selected === 2 ? 'good' : 'bad'}>
            <b>{selected === 2 ? 'Đúng' : selected ? 'Chưa đúng' : 'Bỏ trống'}</b> · {q[6]}
          </div>
        )}
      </article>
    )
  }
  function PracticeCard({ p }: { p: Practice }) {
    const refresh = useRefresh(),
      id = p.ids[p.i]
    function next(delta: number) {
      p.i += delta
      drawPractice()
    }
    function finishPractice() {
      const wrong = p.ids.filter((i) => p.ans[i] !== 2)
      wrong.forEach((i) => track(i, p.ans[i]))
      save()
      open(
        <>
          <h2>
            Đúng {p.ids.length - wrong.length} / {p.ids.length}
          </h2>
          <div className="opts">
            <button onClick={quiz}>Chọn chủ đề</button>
            {wrong.length > 0 && (
              <button onClick={() => startPractice(wrong)}>Làm lại phần chưa đúng</button>
            )}
          </div>
          {wrong.map((i) => (
            <Card key={i} id={i} p={p} done />
          ))}
        </>,
        2,
      )
    }
    return (
      <div className="panel">
        <Row>
          <h2>
            Câu {p.i + 1} / {p.ids.length}
          </h2>
          <button onClick={quiz}>Chọn chủ đề</button>
        </Row>
        <Card id={id} p={p} done={!!p.ans[id]} onChange={refresh} />
        <Row>
          {p.i > 0 && <button onClick={() => next(-1)}>← Trước</button>}
          {p.i < p.ids.length - 1 ? (
            <button className="primary" onClick={() => next(1)}>
              Tiếp theo →
            </button>
          ) : (
            <button className="primary" onClick={finishPractice}>
              Xem kết quả
            </button>
          )}
        </Row>
      </div>
    )
  }
  function Prompt({ x }: { x: Attempt }) {
    const c = D.cases[x.c]
    return x.split ? (
      <>
        <h3>Phần A · Lý thuyết (1 điểm)</h3>
        <p>{shortAnswers[x.c][0]}</p>
        <h3>Phần B · {c[0]} (2 điểm)</h3>
        <p>{c[1]}</p>
        <b>{mini[x.c][0]}</b>
      </>
    ) : (
      <>
        <h3>{c[0]}</h3>
        <p>{c[1]}</p>
        <b>{c[2]}</b>
      </>
    )
  }
  function begin(i: number, split: boolean) {
    if (S.live) return run()
    if (!confirm('Bắt đầu tính giờ 75 phút?')) return
    const list =
      i === 4
        ? shuffled([4, 4, 5, 5, 5, 7, 5].flatMap((n, k) => shuffled(ids(k)).slice(0, n)))
        : D.papers[i]
    S.live = {
      ...options(list),
      split,
      end: Date.now() + 4500000,
      name: i === 4 ? 'Đề trộn' : 'Đề ' + (i + 1),
      c: i === 4 ? Math.floor(Math.random() * 8) : i,
      flags: {},
      text: '',
      marks: [],
    }
    save()
    run()
  }
  function finish(auto = false) {
    const x = S.live
    if (!x) return
    if (
      !auto &&
      !confirm(
        'Còn ' +
          (35 - count(x.ans)) +
          ' câu trống. ' +
          (x.text ? '' : 'Nếu làm tự luận trên giấy, giữ bài để đối chiếu. ') +
          'Nộp ngay?',
      )
    )
      return
    x.ids.forEach((i) => track(i, x.ans[i]))
    const n = x.ids.filter((i) => x.ans[i] === 2).length
    S.history.unshift({
      ...x,
      n,
      total: n * 0.2,
      date: new Date().toLocaleString('vi-VN'),
      auto: auto || remaining(x.end) === 0,
    })
    S.history = S.history.slice(0, 15)
    delete S.live
    save()
    showResult(0)
  }
  function expired(x: Attempt) {
    if (x !== S.live) return true
    if (remaining(x.end)) return false
    finish(true)
    return true
  }
  function tick() {
    const x = S.live
    if (!x || expired(x)) return
    const clock = document.getElementById('clock'),
      seconds = remaining(x.end)
    if (clock) clock.textContent = Math.floor(seconds / 60) + ':' + pad(seconds % 60)
  }
  watchTime(tick)
  function List() {
    const [split, setSplit] = useState(true)
    return (
      <>
        <h2>Thi thử 75 phút</h2>
        <article>
          <label>
            Phần tự luận 3 điểm{' '}
            <select
              style={{ maxWidth: '100%' }}
              id="split"
              value={split ? '1' : '0'}
              onChange={(e) => setSplit(e.target.value === '1')}
            >
              <option value="1">Lý thuyết 1 điểm + tình huống 2 điểm</option>
              <option value="0">Tình huống tổng hợp 3 điểm</option>
            </select>
          </label>
          <small>
            Đề cương không ấn định số câu tự luận hay điểm mỗi ý. Đây là hai phương án luyện tập.
          </small>
        </article>
        <article>
          <b>35 câu × 0,2 điểm và phần viết 3 điểm</b>
          <p>
            Bốn đề cố định không trùng câu trắc nghiệm. Đề trộn lấy lại câu từ ngân hàng này. Mỗi lượt
            đảo vị trí đáp án. Dành 35 phút cho trắc nghiệm, 30 phút cho phần viết và 10 phút soát bài.
          </p>
          <p>
            Không dùng tài liệu. Đồng hồ tiếp tục chạy khi đóng trang. Hết giờ sẽ tự chấm khi trang hoạt
            động trở lại. Lịch sử lưu tối đa 15 lượt.
          </p>
        </article>
        <div className="two">
          {D.papers.map((_, i) => (
            <button className="tile" data-paper={i} key={i} onClick={() => begin(i, split)}>
              Đề {i + 1}
              <small>{D.cases[i][0]} · 35 câu</small>
            </button>
          ))}
        </div>
        <button className="tile" data-paper={4} onClick={() => begin(4, split)}>
          Đề trộn có phân bổ chủ đề<small>Tình huống ngẫu nhiên từ bộ 8 bài</small>
        </button>
        <h2>Lịch sử thi</h2>
        {S.history.length
          ? S.history.map((x, i) => (
              <button key={x.end} className="tile" onClick={() => showResult(i)}>
                {x.name} · {x.date}
                <small>
                  {x.checked
                    ? 'Tổng ' + x.total.toFixed(1) + '/10'
                    : 'Đúng ' + x.n + '/35 · Cần tự chấm tự luận'}
                </small>
              </button>
            ))
          : 'Bạn chưa hoàn thành đề nào.'}
      </>
    )
  }
  function Exam({ x }: { x: Attempt }) {
    const k = x.i,
      refresh = useRefresh()
    function jump(i: number) {
      if (expired(x)) return
      x.i = i
      save()
      refresh()
      scrollTo(0, 0)
    }
    return (
      <div className="panel">
        <Row>
          <b>
            {x.name}　/　{k === 35 ? 'Tự luận • 3 điểm' : 'Câu ' + (k + 1)}
          </b>
          <small id="status">
            {count(x.ans)}/35 đã chọn · {count(x.flags)} cờ
          </small>
        </Row>
        {k === 35 ? (
          <article>
            <Prompt x={x} />
            <p>
              <textarea
                placeholder="Trả lời tại đây hoặc viết trên giấy"
                value={x.text}
                onChange={(e) => {
                  if (expired(x)) return
                  x.text = e.target.value
                  save()
                  refresh()
                }}
              />
            </p>
          </article>
        ) : (
          <Card key={k} id={x.ids[k]} p={x} done={false} live={x} onChange={refresh} />
        )}
        <Row>
          {k > 0 && <button onClick={() => jump(k - 1)}>← Trước</button>}
          {k < 35 ? (
            <button className="primary" onClick={() => jump(k + 1)}>
              {k === 34 ? 'Sang tự luận →' : 'Tiếp →'}
            </button>
          ) : (
            <button onClick={() => jump(0)}>Rà lại từ đầu</button>
          )}
        </Row>
        <article>
          <div id="map" className="map">
            {x.ids.map((v, i) => (
              <button
                key={v}
                className={(k === i ? 'primary' : x.ans[v] ? 'mark' : '') + (x.flags[v] ? ' flag' : '')}
                onClick={() => jump(i)}
              >
                {i + 1}
              </button>
            ))}
            <button onClick={() => jump(35)} className={k === 35 ? 'primary' : x.text ? 'mark' : ''}>
              TL
            </button>
          </div>
          <p>
            <small>TL là tự luận. Vạch cam là câu đã gắn cờ.</small>
          </p>
          <button data-erp="finish" className="primary" onClick={() => finish()}>
            Nộp bài luyện tập
          </button>
        </article>
        <small>
          Trừ khi đề nêu khác, bài kế toán giả định không VAT, nhận trước hóa đơn theo GR/IR, ghi giá vốn
          khi xuất giao. Nếu làm trên giấy, giữ lại bài để tự chấm.
        </small>
      </div>
    )
  }
  function Review({ x }: { x: Result }) {
    const refresh = useRefresh()
    const rubric = D.cases[x.c].slice(3)
    const labels = x.split
      ? [
          ...shortAnswers[x.c].slice(1).map((s) => 'A · ' + s),
          ...mini[x.c][1].map((k) => 'B · ' + rubric[k]),
        ]
      : rubric
    const points = x.marks.filter(Boolean).length * 0.5
    function grade() {
      x.total = x.n * 0.2 + x.marks.filter(Boolean).length * 0.5
      x.checked = true
      save()
      refresh()
    }
    return (
      <div className="panel">
        <Row>
          <h2>
            {x.name}
            {x.auto ? ' · Hết giờ' : ' · Kết quả'}
          </h2>
          <button onClick={list}>Danh sách đề</button>
        </Row>
        <article>
          <div id="points">
            <div className="amount">
              {x.checked ? x.total.toFixed(1) + ' / 10' : x.n + ' / 35 câu đúng'}
            </div>
            Trắc nghiệm {(x.n * 0.2).toFixed(1)}/7　·　
            {x.checked ? 'Tự chấm ' + points + '/3' : 'Chưa chấm tự luận'}
          </div>
          <p>
            {D.t
              .slice(0, 7)
              .map((v, k) => {
                const a = x.ids.filter((j) => D.q[j][0] === k)
                return v + ' ' + a.filter((j) => x.ans[j] === 2).length + '/' + a.length
              })
              .join('　·　')}
          </p>
        </article>
        <article>
          <Prompt x={x} />
          <p style={{ whiteSpace: 'pre-wrap' }}>{x.text || 'Đối chiếu với bài viết tay của bạn.'}</p>
          <h3>Tự chấm 0,5 điểm mỗi ý</h3>
          {labels.map((s, j) => (
            <label key={j}>
              <input
                type="checkbox"
                checked={!!x.marks[j]}
                onChange={(e) => {
                  x.marks[j] = e.target.checked
                  grade()
                }}
              />{' '}
              {s}
            </label>
          ))}
          <button
            className="primary"
            onClick={() => {
              grade()
              scrollTo(0, 0)
            }}
          >
            Lưu điểm tự luận
          </button>
        </article>
        <h2>Xem lại từng câu</h2>
        {x.ids.map((j, k) => (
          <details key={j}>
            <summary>
              {x.ans[j] === 2 ? '✓ ' : '✗ '}
              {k + 1}. {D.q[j][1]}
            </summary>
            <Card id={j} p={x} done />
          </details>
        ))}
      </div>
    )
  }
  function list() {
    open(<List />)
  }
  function run() {
    if (!S.live) return list()
    if (expired(S.live)) return
    open(<Exam x={S.live} />)
    tick()
  }
  function paused() {
    if (!S.live || expired(S.live)) return
    open(
      <>
        <h2>Đề thi đang tính giờ</h2>
        <article>
          <h3>{S.live.name}</h3>
          <p>Bài làm đã lưu trên máy. Đồng hồ vẫn chạy khi bạn rời đề.</p>
          <button data-erp="resume" className="primary" onClick={run}>
            Tiếp tục làm bài
          </button>
        </article>
      </>,
      0,
    )
    tick()
  }
  return {
    list,
    run,
    paused,
    startPractice,
    practice: (p: Practice, path: string) => open(<PracticeCard p={p} />, 2, path),
    result: (i: number) => open(<Review x={S.history[i]} />, 6, 'result/' + S.history[i].end),
  }
}
