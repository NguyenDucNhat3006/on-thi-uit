import { entries } from './portal/native'
import { library } from './portal/public'
import { useState, type ReactNode } from 'react'
import { erpExam } from './exams/ErpExam'
import { range, shuffled } from './exams/shared'
import { boot, screen, renderInto } from './courses/boot'
import { Erp } from './courses/Erp'
import { StillLife } from './shared/Volume'
import { Icon } from './shared/icons'
import { store, remember as record, connectCloud } from './shared/store'
import { courseHistory } from './shared/history'
import { labs, Tile } from './study/ErpLabs'
import content from './content/is336.json'
import { Manual, Resources, Outline } from './study/ErpReader'

type Props = Parameters<typeof erpExam>[0]
type Progress = Props['S'] & {
  notes: Record<number, string>
  essay: Record<number, string>
  case: Record<number, string>
  known: Record<number, number>
}
type Practice = Parameters<Props['setPractice']>[0]
entries('IS336', content, library.edits)
const D = content.D as Props['D'] & typeof content.D
const { names, topics, shortAnswers } = content
const mini = content.mini as Props['mini']
const key = 'IS336-full-24'
const S: Progress = {
  seen: {},
  wrong: {},
  notes: {},
  history: [],
  stars: {},
  essay: {},
  case: {},
  known: {},
}
let memory = false,
  practice: Practice
try {
  Object.assign(S, JSON.parse(store.getItem(key) || '{}'))
} catch {
  memory = true
}
boot('IS336')
function save() {
  try {
    store.setItem(key, JSON.stringify(S))
  } catch {
    memory = true
    document.querySelector('#crumb')!.textContent = 'Bộ nhớ tạm · Giữ tab này mở'
  }
}
const ids = (k: number) => D.q.flatMap((v, i) => (v[0] === k ? [i] : []))
const sum = (o: object) => Object.keys(o).length
const core = () => D.papers.flat()
const menu = ['home', 'book', 'mc', 'calc', 'layers', 'pen', 'clock', 'wrong', 'paper'] as const
function frame(n: number, body: ReactNode, path = 'page/' + n) {
  document.body.classList.toggle('lock', !!S.live)
  document.body.classList.toggle('memory', memory)
  const more = ![0, 2, 6].includes(n)
  renderInto(
    '#menu',
    <>
      {names.map((t, i) => (
        <button className={i === n ? 'current' : ''} key={i} onClick={() => go(i)}>
          <Icon name={menu[i]} />
          {t}
        </button>
      ))}
      <select
        className={'erp-more' + (more ? ' selected' : '')}
        aria-label="Các mục ôn tập ERP"
        value={more ? n : ''}
        onChange={(e) => go(+e.target.value)}
      >
        <option value="" disabled>
          Thêm
        </option>
        {names.map(
          (name, i) =>
            ![0, 2, 6].includes(i) && (
              <option key={i} value={i}>
                {i === 3 ? 'Bài tính' : name}
              </option>
            ),
        )}
      </select>
    </>,
  )
  document.querySelector('#crumb')!.textContent = 'IS336.R12　/　' + names[n]
  document.querySelector('#clock')!.textContent = S.live
    ? ''
    : memory
      ? 'Chỉ lưu trong phiên'
      : 'Lưu trên trình duyệt này'
  screen(body)
  scrollTo(0, 0)
  navigation.record(path)
}
function go(n: number) {
  if (S.live) return run()
  ;[home, book, quiz, calc, lab, essay, exams, errors, source][n]()
}
function home() {
  const best = S.history.filter((x) => x.checked).map((x) => x.total)
  frame(
    0,
    <Erp
      art={<StillLife course="IS336" />}
      {...{
        topics: D.t.map((title, i) => {
          const list = ids(i),
            right = list.filter((k) => S.seen[k] && !S.wrong[k]).length
          return {
            title,
            right,
            total: list.length,
            active: list.some((k) => S.seen[k] || S.wrong[k]),
            start: () => startQ(ids(i)),
          }
        }),
        seen: sum(S.seen),
        wrong: sum(S.wrong),
        right: D.q.filter((_, i) => S.seen[i] && !S.wrong[i]).length,
        total: D.q.length,
        essays: D.e.length,
        cases: D.cases.length,
        terms: D.term.length,
        saved: sum(S.stars),
        best: best.length ? Math.max(...best).toFixed(1) : null,
        practice: () => startQ(core(), 10),
        exams: () => exams(),
        errors: () => errors(),
        stars: () => (sum(S.stars) ? startQ(Object.keys(S.stars).map(Number)) : quiz()),
        essay: () => essay(),
        calc: () => calc(),
        lab: () => lab(),
        abc: () => book(1),
        cards: () => book(3),
        outline: () => courseMap(),
      }}
    />,
  )
}
const { lab, calc, drawing } = labs(frame, book)
function book(i = 0) {
  frame(
    1,
    <>
      <h2>Sổ tay ERP</h2>
      <div className="opts">
        {['Ba quy trình', 'Kế toán ABC', 'Bản đồ kiến thức', 'Thẻ nhớ'].map((x, k) => (
          <button key={k} onClick={() => book(k)} className={k === i ? 'sel' : ''}>
            {x}
          </button>
        ))}
      </div>
      <div id="reader">
        {i === 3 ? (
          <Cards />
        ) : i === 2 ? (
          D.t.map((t, k) => (
            <article key={k}>
              <h3>{t}</h3>
              {topics[k]}
              <p>
                <button onClick={() => startQ(ids(k))}>Luyện phần này</button>
              </p>
            </article>
          ))
        ) : (
          <Manual chapter={i} />
        )}
      </div>
    </>,
    'book/' + i,
  )
}
function Cards() {
  const [deck, deal] = useState(() => shuffled(range(D.term.length))),
    [pos, seek] = useState(0),
    [back, flip] = useState(false)
  const k = deck[pos],
    v = D.term[k]
  function memo(ok: boolean) {
    if (ok) S.known[k] = 1
    else delete S.known[k]
    save()
    seek((pos + 1) % deck.length)
    flip(false)
  }
  function redo() {
    const d = shuffled(range(D.term.length).filter((i) => !S.known[i]))
    if (!d.length) return alert('Bạn đã đánh dấu nhớ tất cả thẻ.')
    deal(d)
    seek(0)
    flip(false)
  }
  return (
    <>
      <div className="row">
        <span className="tag">{D.t[+v[0]]}</span>
        <b>
          {pos + 1} / {deck.length}　·　Nhớ {sum(S.known)}
        </b>
      </div>
      <p>
        <button className="flash" onClick={() => flip(!back)}>
          {v[back ? 2 : 1]}
        </button>
      </p>
      Nhấn vào thẻ để lật.
      <div className="opts">
        <button onClick={() => memo(false)}>Xem lại sau</button>
        <button className="primary" onClick={() => memo(true)}>
          Đã nhớ
        </button>
        <button onClick={redo}>Chỉ học thẻ chưa nhớ</button>
      </div>
    </>
  )
}
const stars = () => startQ(Object.keys(S.stars).map(Number))
function quiz() {
  frame(
    2,
    <>
      <h2>Trắc nghiệm</h2>
      <div className="opts">
        <button className="primary" onClick={() => startQ(core(), 15)}>
          Luyện ngẫu nhiên 15 câu
        </button>
        <button onClick={() => startQ(core().filter((i) => !S.seen[i]))}>Câu chưa làm</button>
        <button onClick={stars}>Câu đã đánh dấu</button>
      </div>
      {D.t.map((x, i) => (
        <Tile
          key={i}
          title={x}
          detail={ids(i).length + ' câu · ' + ids(i).filter((j) => S.seen[j]).length + ' đã làm'}
          run={() => startQ(ids(i))}
        />
      ))}
    </>,
  )
}
function errors() {
  const a = Object.keys(S.wrong).map(Number)
  frame(
    7,
    <>
      <h2>Sổ sai</h2>
      <article>
        Gồm câu trắc nghiệm trả lời sai hoặc bỏ trống khi chấm. Trả lời đúng để đưa câu ra khỏi sổ.
        <div className="opts">
          <button className="primary" onClick={() => startQ(a)}>
            Luyện lại {a.length} câu
          </button>
          <button onClick={stars}>Đã lưu · {sum(S.stars)}</button>
        </div>
      </article>
      {a.map((i) => (
        <details key={i}>
          <summary>{D.q[i][1]}</summary>
          <p>Bạn chọn {S.wrong[i] && D.q[i][S.wrong[i]] ? D.q[i][S.wrong[i]] : 'bỏ trống'}</p>
          <strong>{D.q[i][2]}</strong>
          <p>{D.q[i][6]}</p>
        </details>
      ))}
    </>,
  )
}
function essay() {
  frame(5, <Essays />)
}
const clean = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
const search = D.e.map((e, i) => clean([...e, ...D.models[i]].join(' ')))
function Essays() {
  const [v, filter] = useState('')
  return (
    <>
      <h2>Tự luận và tình huống</h2>
      <div className="note">
        20 câu hỏi giữ nguyên theo đề cương. Bài mẫu do người soạn biên soạn để luyện thi. Hãy thử viết
        trước, sau đó mở từng phần để đối chiếu.
      </div>
      <h2>8 tình huống</h2>
      <div className="opts">
        {D.cases.map((x, i) => (
          <button key={i} onClick={() => solo(i)}>
            {x[0]}
          </button>
        ))}
      </div>
      <h2>20 câu trọng tâm · Tóm tắt và bài mẫu</h2>
      <input
        style={{ width: '100%' }}
        placeholder="Tìm theo từ khóa hoặc số câu"
        onChange={(e) => filter(clean(e.target.value.trim()))}
      />
      {D.e.map(([q, a], i) => {
        const [memo, ...paras] = D.models[i]
        return (
          <details
            key={i}
            className="essay"
            hidden={/^\d+$/.test(v) ? i + 1 !== Number(v) : !search[i].includes(v)}
          >
            <summary>{q}</summary>
            <div className="reader">
              <details className="recall">
                <summary>Tóm tắt dễ nhớ</summary>
                <p>{memo}</p>
              </details>
              <details className="sample">
                <summary>Bài mẫu đầy đủ</summary>
                {paras.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </details>
              <label>
                Tự viết câu {i + 1}
                <textarea
                  placeholder="Thử trình bày bằng lời của bạn…"
                  onChange={(e) => {
                    S.essay[i] = e.target.value
                    save()
                  }}
                  defaultValue={S.essay[i]}
                />
              </label>
              <details>
                <summary>So với gợi ý ngắn</summary>
                <p>{a}</p>
              </details>
            </div>
          </details>
        )
      })}
    </>
  )
}
function solo(i: number) {
  frame(5, <Case i={i} />, 'case/' + i)
}
function Case({ i }: { i: number }) {
  const [title, s, q, ...rubric] = D.cases[i]
  const [grade, score] = useState(0)
  return (
    <>
      <article>
        <h3>{title}</h3>
        <p>{s}</p>
        <b>{q}</b>
        <p>
          <textarea
            onChange={(e) => {
              S.case[i] = e.target.value
              save()
            }}
            placeholder="Tự viết hoặc vẽ BPMN trên giấy"
            defaultValue={S.case[i]}
          />
        </p>
        <details>
          <summary>Xem và đánh dấu từng ý đạt</summary>
          {rubric.map((x, j) => (
            <label key={j}>
              <input type="checkbox" onChange={(e) => score(grade + (e.target.checked ? 0.5 : -0.5))} />{' '}
              {x}
            </label>
          ))}
          <b id="grade">{grade} / 3</b>
        </details>
      </article>
      <div className="opts">
        <button onClick={() => solo((i + 1) % D.cases.length)}>Tình huống khác</button>
        <button onClick={essay}>Tất cả tự luận</button>
      </div>
    </>
  )
}
function courseMap() {
  frame(
    8,
    <Outline
      train={(k) => startQ(k.flatMap(ids), 12)}
      drawing={drawing}
      essay={essay}
      source={source}
    />,
    'outline/0',
  )
}
function source() {
  frame(8, <Resources outline={courseMap} />)
}
const {
  startPractice: startQ,
  list: exams,
  run,
  result,
  ...paperUI
} = erpExam({
  S,
  D,
  shortAnswers,
  mini,
  ids,
  save,
  quiz,
  frame,
  showResult: (i) => result(i),
  setPractice: (p) => {
    practice = p
  },
  drawPractice: drawQ,
  savePractice,
})
function savePractice() {
  try {
    store.setItem('uit.is336.practice', JSON.stringify(practice))
    return true
  } catch {
    return false
  }
}
function drawQ() {
  const n = practice.ids[practice.i]
  paperUI.practice(practice, (savePractice() ? 'practice/' : 'q/') + n)
}
const id = 'IS336'
const remember = (path: string) => record(id, path)
const path = () => location.hash.slice(1)
const route = () => path().split('/')
const valid = (n: number, max: number) => Number.isInteger(n) && n >= 0 && n < max

const navigation = courseHistory(remember, (p) => {
  const kind = p.split('/')[0]
  return ['practice', 'q'].includes(kind) ? 'practice' : p
})
const open = () => {
  const [kind, arg] = route(),
    n = Number(arg)
  if (S.live) {
    // Keep materials locked during the test and keep its original deadline.
    if (path() === 'page/0') {
      return paperUI.paused()
    }
    run()
    return
  }
  if (kind === 'result') {
    const i = S.history.findIndex((item) => item.end === n)
    return i < 0 ? exams() : result(i)
  }
  if (kind === 'practice' && valid(n, D.q.length)) {
    try {
      const last = JSON.parse(store.getItem('uit.is336.practice') || 'null') as Practice | null
      if (last?.ids?.[last.i] === n && last.ids.every((i) => valid(i, D.q.length))) {
        practice = last
        drawQ()
        return
      }
    } catch {}
    startQ([n])
  } else if (kind === 'outline') courseMap()
  else if (kind === 'q' && valid(n, D.q.length)) startQ([n])
  else if (kind === 'topic' && valid(n, D.t.length)) startQ(ids(n))
  else if (kind === 'case' && valid(n, D.cases.length)) solo(n)
  else if (kind === 'book' && valid(n, 4)) book(n)
  else if (kind === 'essay' && valid(n, D.e.length)) {
    essay()
    const el = document.querySelectorAll<HTMLDetailsElement>('details.essay')[n]
    if (el) {
      el.open = true
      el.scrollIntoView({ block: 'start' })
      navigation.record('essay/' + n)
    }
  } else go(kind === 'page' && valid(n, 9) ? n : 0)
}
navigation.start(open)

addEventListener('pageshow', (e) => {
  if (e.persisted) remember(path())
})
connectCloud()
