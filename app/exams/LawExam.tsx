import { useEffect, type ReactNode } from 'react'
import { store } from '../shared/store'
import { Clock, shuffled, pad, range, showDialog, useRefresh, watchTime } from './shared'
type Attempt = { due: number; end: number; txt: string[]; scores: (number | null)[] }
type Case = {
  id: number
  n: number
  j: number
  t: string
  src: string
  tags: string
  p: string
  a: [string, string, string][]
}
type Note = {
  id: number
  c: number
  t: string
  q: string
  opts: string[]
  a: string
  ex: string
  r: string
  p: string
}
type Deck = {
  m: string
  f: string
  n: string
  l: Note[]
  i: number
  sc: number
  miss: Note[]
  show: boolean
  order?: number[] | null
  pick?: number
}
type Props = {
  notes: Note[]
  group: (f: string, x: Note) => boolean
  slide: (c: number, p: number) => void
  tests: { t: string; cases: Case[] }[]
  cases: Case[]
  paths: Record<string, string>
  state: {
    known: Record<number, boolean>
    q: Record<number, boolean>
    runs: Record<number, Attempt>
    draft: Record<string, string>
    saved: Record<string, boolean>
  }
  dialog: HTMLDialogElement
  go: (path: string) => void
  save: () => void
  toast: (message: string) => void
  showScreen: (node: ReactNode) => void
  redraw: () => void
  print: (kind: string, i?: number) => void
  mark: (key: string) => void
}
const stats = (r: Attempt) => r.txt.filter((t) => t.trim()).length + '/9 ý đã viết'
export function lawExam({
  notes,
  group,
  slide,
  state,
  cases,
  tests,
  paths,
  dialog,
  go,
  showScreen: screen,
  redraw,
  print,
  toast,
  save,
  mark,
}: Props) {
  function Icon({ name }: { name: string }) {
    return (
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <path d={paths[name]} />
      </svg>
    )
  }
  function Button({
    action,
    icon,
    css = 'ghost',
    children,
    run,
  }: {
    action: string
    icon?: string
    css?: string
    children: ReactNode
    run: () => void
  }) {
    return (
      <button className={css} data-a={action} onClick={() => run()}>
        {icon && <Icon name={icon} />}
        {children}
      </button>
    )
  }
  function begin(n: number) {
    dialog.close()
    state.runs[n] = {
      txt: Array(9).fill(''),
      scores: Array(9).fill(null),
      end: 0,
      due: Date.now() + 3600000,
    }
    save()
    go('exam ' + n)
  }
  function finish(n: number) {
    const r = state.runs[n]
    if (!r || r.end) return
    const expired = r.due <= Date.now()
    r.end = Math.min(Date.now(), r.due)
    save()
    redraw()
    if (expired) toast('Hết 60 phút, bài đã được lưu và nộp.')
  }
  function confirm(n: number, restart = false) {
    const close = () => dialog.close()
    showDialog(
      dialog,
      <>
        <div className="line">
          <h3>{restart ? 'Làm lại đề ' + pad(n + 1) + '?' : 'Nộp bài thi?'}</h3>
          <button className="icoBtn" data-a="close" title="Đóng" aria-label="Đóng" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="stack">
          <p>
            {restart
              ? 'Bài làm và điểm tự chấm của đề này sẽ được thay bằng lượt mới.'
              : stats(state.runs[n]) +
                '. Sau khi nộp, bài sẽ được khóa để bạn đối chiếu với đáp án. Nếu viết trên giấy, bạn vẫn có thể nộp và tự chấm.'}
          </p>
          <div className="actions">
            <Button action="close" run={close}>
              {restart ? 'Giữ bài cũ' : 'Tiếp tục làm'}
            </Button>
            {restart ? (
              <Button action={'begin ' + n} icon="time" css="btn" run={() => begin(n)}>
                Làm lại
              </Button>
            ) : (
              <Button action="finish" icon="check" css="btn" run={() => finish(n)}>
                Nộp bài
              </Button>
            )}
          </div>
        </div>
      </>,
    )
  }
  function Papers() {
    return (
      <div className="page">
        <div className="row">
          <div>
            <h1>12 đề thi thử</h1>
            <p className="sub">Mỗi đề 3 câu tự luận, mỗi câu 3 ý. Thời gian 60 phút.</p>
          </div>
          <Button action="print exams" icon="print" run={() => print('exams')}>
            In 12 đề
          </Button>
        </div>
        <p className="band">
          Mỗi đề mô phỏng phối hợp 5 trong 6 chương, luôn có thuế để luyện trọng tâm. Bạn có thể viết
          trên giấy hoặc nhập tại đây. Đồng hồ vẫn chạy khi rời trang. Đáp án chỉ hiện trong bài thi sau
          khi nộp. Thang tự chấm do bộ ôn đề xuất.
        </p>
        <div className="grid">
          {tests.map((e, n) => {
            const r = state.runs[n],
              chs = [...new Set(e.cases.map((t) => t.tags).join(''))].sort(),
              expired = r && r.due <= Date.now()
            return (
              <div className="test" key={n}>
                <div className="line">
                  <span className="tag">Đề {pad(n + 1)}</span>
                  <small>
                    {r?.end ? (
                      <b className="ok">Đã nộp</b>
                    ) : r ? (
                      expired ? (
                        'Hết giờ'
                      ) : (
                        'Đang làm'
                      )
                    ) : (
                      'Chương ' + chs.join(', ')
                    )}
                  </small>
                </div>
                <h3>{e.t}</h3>
                <p>{e.cases.map((x) => x.t).join(' · ')}</p>
                <div className="line">
                  <Button
                    action={(r ? 'go exam ' : 'begin ') + n}
                    css="btn sm"
                    icon={r?.end ? 'exam' : 'time'}
                    run={() => (r ? go('exam ' + n) : begin(n))}
                  >
                    {r ? (r.end ? 'Xem bài' : expired ? 'Xem kết quả' : 'Tiếp tục') : 'Bắt đầu thi'}
                  </Button>
                  <div className="flex">
                    {!!r?.end && (
                      <Button action={'restart ' + n} css="text" run={() => confirm(n, true)}>
                        Làm lại
                      </Button>
                    )}
                    <Button
                      action={'print exam ' + n}
                      css="ghost sm"
                      icon="print"
                      run={() => print('exam', n)}
                    >
                      In đề
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  function Questions({ c, r, refresh }: { c: Case; r?: Attempt; refresh: () => void }) {
    const closed = !!r?.end,
      key = 'c' + c.id,
      saved = state.saved[key],
      title = saved ? 'Bỏ đánh dấu' : 'Đánh dấu để ôn lại'
    return (
      <section className="box case jump" id={'case' + c.j}>
        <div className="line">
          <h2>
            {r ? 'Câu ' + (c.j + 1) + '. ' : ''}
            {c.t}
          </h2>
          <button
            data-a={'mark ' + key}
            className={'icoBtn' + (saved ? ' selected' : '')}
            title={title}
            aria-label={title}
            onClick={() => {
              mark(key)
              refresh()
            }}
          >
            <Icon name="save" />
          </button>
        </div>
        {(!r || closed) && (
          <small>
            {c.src} · Chương {[...c.tags].join(', ')}
          </small>
        )}
        <p className="prompt">{c.p}</p>
        {c.a.map(([q, a, ref], k) => {
          const j = 3 * c.j + k,
            id = r ? 'e' + c.n + '-' + j : key + '-' + k
          function change(value: string) {
            if (r) {
              if (r.end) return
              if (Date.now() >= r.due) return finish(c.n)
              r.txt[j] = value
            } else state.draft[id] = value
            save()
            refresh()
          }
          return (
            <div className="question" key={id}>
              <label htmlFor={id}>
                {'abc'[k]}) {q}
              </label>
              <textarea
                id={id}
                readOnly={closed}
                placeholder={
                  closed
                    ? 'Bạn chưa nhập câu trả lời cho ý này.'
                    : 'Viết lập luận, căn cứ và kết luận của bạn…'
                }
                value={(r ? r.txt[j] : state.draft[id]) || ''}
                onChange={(e) => change(e.target.value)}
              />
              {(!r || closed) && (
                <details open={closed}>
                  <summary>
                    Gợi ý trả lời <Icon name="next" />
                  </summary>
                  <div className="answer">
                    <p>{a}</p>
                    <p className="ref">{ref}</p>
                  </div>
                </details>
              )}
              {closed && r && (
                <div className="scoreline" data-score={j}>
                  <small>Tự chấm</small>
                  {range(3).map((i) => (
                    <Button
                      key={i}
                      action={'score ' + j + ' ' + i}
                      css={'ghost sm ' + (r.scores[j] === i ? 'on' : '')}
                      run={() => {
                        r.scores[j] = i
                        save()
                        refresh()
                      }}
                    >
                      {i} điểm
                    </Button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </section>
    )
  }
  function Practice({ id }: { id: number }) {
    const refresh = useRefresh(),
      next = (id + 1) % cases.length
    return (
      <div className="page narrow">
        <Button action="go practice case" css="crumb" icon="back" run={() => go('practice case')}>
          Ngân hàng 36 tình huống
        </Button>
        <div className="line">
          <small>Tình huống {pad(id + 1)} / 36 · Gợi ý 18 phút</small>
          <Button action={'print case ' + id} icon="print" css="ghost sm" run={() => print('case', id)}>
            In bài
          </Button>
        </div>
        <Questions c={cases[id]} refresh={refresh} />
        <div className="actions">
          <Button action="go exams" icon="time" run={() => go('exams')}>
            Luyện đề đầy đủ
          </Button>
          <Button action={'go case ' + next} icon="arrow" css="btn" run={() => go('case ' + next)}>
            Tình huống tiếp theo
          </Button>
        </div>
      </div>
    )
  }
  function Paper({ n }: { n: number }) {
    const r = state.runs[n],
      refresh = useRefresh()
    useEffect(() => {
      if (!r || r.end) return
      return watchTime(() => {
        if (!r.end && r.due <= Date.now()) finish(n)
      })
    }, [r, n])
    return (
      <div className="page narrow">
        <Button action="go exams" icon="back" css="crumb" run={() => go('exams')}>
          Danh sách đề
        </Button>
        <div className="row">
          <div>
            <h1>
              Đề {pad(n + 1)} · {tests[n].t}
            </h1>
            <p className="sub">
              {!r
                ? '60 phút · 9 ý tự luận'
                : r.end
                  ? 'Bài đã nộp · ' + stats(r)
                  : 'Giấy được phép sử dụng. Tự luyện không tra tài liệu điện tử trong 60 phút.'}
            </p>
          </div>
        </div>
        {!r ? (
          <Button action={'begin ' + n} icon="time" css="btn" run={() => begin(n)}>
            Bắt đầu tính giờ
          </Button>
        ) : (
          <>
            {r.end ? (
              <div className="box stack">
                <div className="line">
                  <h3 id="points">
                    {r.scores.reduce<number>((a, b) => a + (b ?? 0), 0)}/18 điểm tự chấm
                  </h3>
                  <small id="scored">Đã chấm {r.scores.filter((x) => x !== null).length}/9 ý</small>
                </div>
                <p>
                  Với mỗi ý, chọn 0 nếu chưa trả lời hoặc sai trọng tâm, 1 nếu đúng một phần, 2 nếu nêu
                  đúng căn cứ và áp dụng đủ dữ kiện. Đây là thang tự chấm tham khảo.
                </p>
                <div className="actions">
                  <Button action={'print key ' + n} icon="print" run={() => print('key', n)}>
                    In đáp án
                  </Button>
                  <Button action={'print work ' + n} icon="file" run={() => print('work', n)}>
                    In bài của bạn
                  </Button>
                  <Button action={'restart ' + n} icon="time" css="text" run={() => confirm(n, true)}>
                    Làm lại
                  </Button>
                </div>
              </div>
            ) : (
              <div className="line examBar">
                <div className="flex">
                  <Icon name="time" />
                  <Clock end={r.due} className="time" warning="law" />
                  <span id="filled" className="desk">
                    {stats(r)}
                  </span>
                </div>
                <div className="actions">
                  {range(3).map((i) => (
                    <Button
                      key={i}
                      action={'jump ' + i}
                      css="icoBtn"
                      run={() => document.getElementById('case' + i)?.scrollIntoView()}
                    >
                      <span className="desk">Câu</span>
                      {i + 1}
                    </Button>
                  ))}
                  <Button action="submit" css="ghost sm" run={() => confirm(n)}>
                    Nộp bài
                  </Button>
                </div>
              </div>
            )}
            {cases
              .filter((c) => c.n === n)
              .map((c) => (
                <Questions key={c.id} c={c} r={r} refresh={refresh} />
              ))}
            {r.end ? (
              <Button action="go exams" css="btn" icon="arrow" run={() => go('exams')}>
                Chọn đề khác
              </Button>
            ) : (
              <Button action="submit" css="btn" icon="check" run={() => confirm(n)}>
                Nộp bài và xem gợi ý
              </Button>
            )}
          </>
        )}
      </div>
    )
  }
  // Keep the old numeric IDs and choice order so a shuffled round survives an upgrade.
  const quizKey = 'uit.ec229.practice'
  let deck: Deck | undefined
  function storeQuiz(d: Deck) {
    try {
      store.setItem(
        quizKey,
        JSON.stringify({ ...d, l: d.l.map((x) => x.id), miss: d.miss.map((x) => x.id) }),
      )
    } catch {}
  }
  function arrange(d: Deck) {
    const x = d.l[d.i]
    if (x && !d.order) d.order = x.opts.length === 1 ? [0, 1] : shuffled([0, 1, 2, 3])
    storeQuiz(d)
  }
  function startRound(m: string, f: string, n: string) {
    const list = shuffled(notes.filter((x) => (m === 'wrong' ? state.q[x.id] === false : group(f, x))))
    if (!list.length) return go('practice quiz')
    deck = { m, f, n, l: list.slice(0, Number(n) || list.length), i: 0, sc: 0, miss: [], show: false }
    arrange(deck)
    go((m === 'card' ? 'card' : 'quiz') + ' ' + f + ' ' + m)
  }
  function restore(f: string, m: string) {
    if (deck && deck.m === m && deck.f === f) return true
    try {
      const last = JSON.parse(store.getItem(quizKey) || 'null')
      const find = (id: number) => notes.find((x) => x.id === id)
      if (last && last.m === m && last.f === f && last.l.every(find) && last.miss.every(find)) {
        const restored: Deck = { ...last, l: last.l.map(find), miss: last.miss.map(find) }
        deck = restored
        if (!restored.order) arrange(restored)
        return true
      }
    } catch {}
    return false
  }
  function Round({ d }: { d: Deck }) {
    const refresh = useRefresh()
    const { m, f, n, l, i, show, miss, sc } = d,
      x = l[i],
      card = m === 'card'
    const back = (
      <Button
        action={'go practice ' + m + ' ' + f}
        css="crumb"
        icon="back"
        run={() => go('practice ' + m + ' ' + f)}
      >
        Luyện tập
      </Button>
    )
    const slideButton = (item: Note, long = false) => (
      <Button
        action={'slide ' + item.c + ' ' + parseInt(item.p)}
        icon="out"
        css="text"
        run={() => slide(item.c, parseInt(item.p))}
      >
        {long ? 'C' + item.c + ' · PDF tr. ' : 'Slide tr. '}
        {item.p}
      </Button>
    )
    function bookmark(item: Note) {
      const key = 'n' + item.id,
        saved = state.saved[key],
        title = saved ? 'Bỏ đánh dấu' : 'Đánh dấu để ôn lại'
      return (
        <button
          className={'icoBtn' + (saved ? ' selected' : '')}
          data-a={'mark ' + key}
          title={title}
          aria-label={title}
          onClick={() => {
            mark(key)
            refresh()
          }}
        >
          <Icon name="save" />
        </button>
      )
    }
    function retry() {
      Object.assign(d, { l: shuffled(miss), i: 0, miss: [], sc: 0, show: false, order: null })
      arrange(d)
      refresh()
      scrollTo(0, 0)
    }
    if (!x)
      return (
        <div className="page narrow">
          {back}
          <div className="box stack">
            <h2>Hoàn thành lượt ôn</h2>
            <p>
              {card ? 'Đã nhớ' : 'Đúng'}{' '}
              <strong>
                {sc}/{l.length}
              </strong>{' '}
              câu.
            </p>
            <div className="actions">
              <Button
                action={'start ' + m + ' ' + f + ' ' + n}
                icon="play"
                css="btn"
                run={() => startRound(m, f, n)}
              >
                Luyện lượt mới
              </Button>
              {miss.length > 0 && (
                <Button action="retry" icon="layers" run={retry}>
                  Làm lại {miss.length} câu
                </Button>
              )}
              <Button action={'go practice case ' + f} icon="edit" run={() => go('practice case ' + f)}>
                Luyện tự luận
              </Button>
            </div>
          </div>
          {miss.map((item) => {
            const known = state.known[item.id]
            return (
              <details key={item.id} id={'note' + item.id} className="topic jump">
                <summary>
                  <span className={known ? 'ok' : 'arr'}>
                    <Icon name={known ? 'check' : 'circle'} />
                  </span>
                  <span className="grow">{item.t}</span>
                  <span className="arr">
                    <Icon name="next" />
                  </span>
                </summary>
                <div className="body">
                  <p>{item.a}</p>
                  <p className="hint">{item.ex}</p>
                  <div className="ref">{item.r}</div>
                  <div className="line">
                    <div className="flex">{slideButton(item, true)}</div>
                    <div className="flex">
                      {bookmark(item)}
                      <Button
                        action={'learn ' + item.id}
                        css={'ghost sm' + (known ? ' done' : '')}
                        icon="check"
                        run={() => {
                          state.known[item.id] = !known
                          save()
                          refresh()
                        }}
                      >
                        {known ? 'Đã nhớ' : 'Đánh dấu đã nhớ'}
                      </Button>
                    </div>
                  </div>
                </div>
              </details>
            )
          })}
        </div>
      )
    const opts = x.opts.length === 1 ? ['Đúng', 'Sai'] : x.opts,
      correct = x.opts.length === 1 ? (+x.opts[0] ? 0 : 1) : 0
    function answer(ok: boolean) {
      if (ok) d.sc++
      else d.miss.push(x)
      save()
    }
    function advance() {
      d.i++
      d.show = false
      d.order = null
      arrange(d)
      refresh()
      scrollTo(0, 0)
    }
    function rate(ok: boolean) {
      state.known[x.id] = ok
      answer(ok)
      advance()
    }
    function pick(j: number) {
      if (d.show) return
      d.pick = j
      state.q[x.id] = j === correct
      d.show = true
      answer(j === correct)
      storeQuiz(d)
      refresh()
    }
    return (
      <div className="page narrow">
        {back}
        <div className="box stack">
          <div className="line">
            <span className="tag">Chương {x.c}</span>
            <b>
              Câu {i + 1} / {l.length}
            </b>
            {bookmark(x)}
          </div>
          <div className="bar">
            <i style={{ width: (100 * (i + 1)) / l.length + '%' }} />
          </div>
          {card ? (
            <div className="flash">
              <h2>{x.t}</h2>
              {!show && (
                <Button
                  action="flip"
                  icon="layers"
                  css="btn"
                  run={() => {
                    d.show = true
                    storeQuiz(d)
                    refresh()
                  }}
                >
                  Lật thẻ
                </Button>
              )}
            </div>
          ) : (
            <>
              <h2>{x.q}</h2>
              <div className="stack topics">
                {d.order?.map((idx, j) => (
                  <button
                    key={idx}
                    data-a={'pick ' + idx}
                    className={
                      'opt ' + (show ? (correct === idx ? 'yes' : d.pick === idx ? 'no' : '') : '')
                    }
                    disabled={show}
                    onClick={() => pick(idx)}
                  >
                    {show && correct === idx && <Icon name="check" />}
                    <span>{'ABCD'[j]}.</span> {opts[idx]}
                  </button>
                ))}
              </div>
            </>
          )}
          {show && (
            <>
              <div className="answer stack">
                {!card && (
                  <b className={d.pick === correct ? 'ok' : 'bad'}>
                    {d.pick === correct ? 'Chính xác' : 'Đáp án đúng là ' + opts[correct]}
                  </b>
                )}
                <p>{x.a}</p>
                <p>{x.ex}</p>
                <small>{x.r}</small>
              </div>
              <div className="actions">
                {card ? (
                  <>
                    <Button action="rate 0" run={() => rate(false)}>
                      Cần ôn lại
                    </Button>
                    <Button action="rate 1" icon="check" css="btn" run={() => rate(true)}>
                      Đã nhớ
                    </Button>
                  </>
                ) : (
                  <Button action="advance" icon="arrow" css="btn" run={advance}>
                    {i + 1 === l.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                  </Button>
                )}
                {slideButton(x)}
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  function show(view: string, n: number) {
    const r = state.runs[n]
    if (view === 'exam' && r && !r.end && r.due <= Date.now()) {
      r.end = r.due
      save()
    }
    screen(
      view === 'case' && cases[n] ? (
        <Practice id={n} />
      ) : view === 'exam' && tests[n] ? (
        <Paper n={n} />
      ) : (
        <Papers />
      ),
    )
  }
  return {
    show,
    startRound,
    restore,
    showRound: () => {
      if (deck) screen(<Round d={deck} />)
    },
  }
}
