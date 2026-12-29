import { StillLife } from '../shared/Volume'
import { useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ModeButton } from '../shared/theme'
import { Icon, type SymbolName } from '../shared/icons'
import { Editor, type Page } from './Editor'
import {
  account,
  api,
  get,
  list,
  parse,
  value,
  commit,
  str,
  publish,
  ApiError,
  norm,
  type AuthUser,
  type Account,
  type Document,
  type Publication,
} from './model'
import type { Summary } from './metrics'
import { nativeEntries } from './native'
import './studio.css'

type Member = { uid: string; email: string; name: string; seen: number; visits: number; info: Summary }
type Access = { owner: boolean; owners: string[]; editors: string[]; members: Member[] }
type Remote = Access & { data: Publication; version: string }
const labels: Record<Page, [string, SymbolName]> = {
  overview: ['Tổng quan', 'home'],
  users: ['Người dùng', 'history'],
  courses: ['Môn học', 'book'],
  papers: ['Đề thi', 'paper'],
  questions: ['Ngân hàng câu hỏi', 'mc'],
  materials: ['Học liệu', 'cards'],
  notices: ['Thông báo', 'flag'],
  analytics: ['Thống kê', 'chart'],
  settings: ['Cài đặt', 'layers'],
}
const pageKeys = Object.keys(labels) as Page[]
const limited: Page[] = ['overview', 'papers', 'questions', 'materials']
const when = (n: number) =>
  n ? new Date(n).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }) : 'Chưa có'
const number = (n: number) => n.toLocaleString('vi-VN')
const id = (d: Document) => d.name.split('/').at(-1)!
function member(d: Document): Member {
  const info: Summary = { attempts: {}, questions: {}, courses: [] }
  try {
    const s = JSON.parse(value(d, 'summary'))
    for (const [k, n] of Object.entries(s.attempts || {}))
      if (typeof n === 'number' && n >= 0 && n <= 100000) info.attempts[k] = n
    for (const [k, v] of Object.entries(s.questions || {}))
      if (
        /^[A-Z0-9_-]+\.[\w.-]+$/.test(k) &&
        Array.isArray(v) &&
        v.every(Number.isSafeInteger) &&
        v[0] >= v[1] &&
        v[1] >= 0 &&
        v[0] <= 100000
      )
        info.questions[k] = [v[0], v[1]]
    if (Array.isArray(s.courses)) info.courses = s.courses.filter((x: unknown) => typeof x === 'string')
  } catch {}
  return {
    uid: id(d),
    email: value(d, 'email'),
    name: value(d, 'name'),
    seen: Date.parse(d.fields.seen?.timestampValue || ''),
    visits: Number(d.fields.visits?.integerValue || 0),
    info,
  }
}
async function permission(path: string, user: AuthUser) {
  try {
    return await get(path, user)
  } catch (e) {
    if (e instanceof ApiError && e.status === 403) return null
    throw e
  }
}
async function load(user: AuthUser): Promise<Remote> {
  const roots = await permission('control/owners', user)
  const owner = !!roots
  if (!owner && !(await permission('editors/' + user.uid, user)))
    throw Error(
      'Tài khoản này chưa được cấp quyền quản trị. Hãy liên hệ chủ quản để được thêm làm cộng tác viên.',
    )
  const [doc, people, staff] = await Promise.all([
    get('publication/live', user),
    owner ? list('members', user) : [],
    owner ? list('editors', user) : [],
  ])
  return {
    owner,
    owners: roots?.fields.emails?.arrayValue?.values.map((v) => v.stringValue) || [],
    editors: staff.map(id),
    members: people.map(member).sort((a, b) => b.seen - a.seen),
    data: await parse(doc, user),
    version: doc?.updateTime || '',
  }
}
function People({ access, user, refresh }: { access: Access; user: AuthUser; refresh: () => void }) {
  const [q, find] = useState(''),
    [filter, choose] = useState('all'),
    [busy, wait] = useState(false)
  const role = (m: Member) =>
    access.owners.includes(m.email)
      ? 'Chủ quản'
      : access.editors.includes(m.uid)
        ? 'Cộng tác viên'
        : 'Sinh viên'
  const active = (m: Member) => Date.now() - m.seen < 7 * 86400000
  const people = access.members.filter(
    (m) =>
      norm(m.name + ' ' + m.email).includes(norm(q)) &&
      (filter === 'all' || (filter === 'active' && active(m)) || role(m) === filter),
  )
  async function grant(m: Member) {
    const revoke = access.editors.includes(m.uid)
    if (
      !confirm(
        (revoke ? 'Thu hồi quyền biên tập của ' : 'Cho phép biên tập câu hỏi, đề và học liệu đối với ') +
          m.email +
          '?',
      )
    )
      return
    wait(true)
    try {
      const path = 'editors/' + encodeURIComponent(m.uid)
      if (revoke) await api('/' + path, user, undefined, 'DELETE')
      else await commit(user, path, { role: str('editor') }, { currentDocument: { exists: false } })
      await refresh()
    } catch (e) {
      alert(String(e))
    } finally {
      wait(false)
    }
  }
  return (
    <>
      <div className="soft">
        <b>Chủ quản</b> · {access.owners.join(' · ')}
        <p>Cộng tác viên chỉ có thể sửa đề và học liệu. Việc cấp hoặc thu hồi quyền có hiệu lực ngay.</p>
      </div>
      <div className="box stack">
        <div className="toolsrow">
          <input
            aria-label="Tìm người dùng"
            className="grow"
            type="search"
            placeholder="Tìm tên hoặc email…"
            value={q}
            onChange={(e) => find(e.target.value)}
          />
          <select value={filter} onChange={(e) => choose(e.target.value)} aria-label="Lọc tài khoản">
            <option value="all">Tất cả vai trò</option>
            <option value="active">Có hoạt động trong 7 ngày</option>
            <option>Chủ quản</option>
            <option>Cộng tác viên</option>
            <option>Sinh viên</option>
          </select>
        </div>
        <div>
          {people.map((m) => (
            <div key={m.uid} className="item">
              <div className="grow">
                <b>{m.name}</b>
                <small>{m.email}</small>
              </div>
              <span className="tag">{role(m)}</span>
              <small>
                {active(m) ? 'Gần đây' : 'Lần cuối'} · {when(m.seen)}
              </small>
              {!access.owners.includes(m.email) && (
                <button disabled={busy} onClick={() => grant(m)}>
                  {access.editors.includes(m.uid) ? 'Thu hồi quyền' : 'Cấp quyền biên tập'}
                </button>
              )}
            </div>
          ))}
          {!people.length && <p className="empty">Chưa có tài khoản phù hợp.</p>}
        </div>
        <small>
          Danh sách ghi nhận người đăng nhập Google khi họ mở trang học từ bản cập nhật này. Máy liên kết
          và khách không được thêm vào đây.
        </small>
      </div>
    </>
  )
}
function Metric({ label, n, icon }: { label: string; n: number; icon: SymbolName }) {
  return (
    <div className="box metric">
      <span className="tile">
        <Icon name={icon} />
      </span>
      <div>
        <small>{label}</small>
        <strong>{number(n)}</strong>
      </div>
    </div>
  )
}
function Reports({ state, more, go }: { state: Remote; more: boolean; go: (x: Page) => void }) {
  const { members, data, owner } = state
  const [code, choose] = useState('EC213')
  const [names, setNames] = useState<Record<string, string>>({})
  useEffect(() => {
    if (!more) return
    let live = true
    nativeEntries(code)
      .then((rows) => {
        if (live) setNames(Object.fromEntries(rows.map((e) => [e.key, e.title])))
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [more, code])
  const courses = Object.keys(data.courses)
  const attempts = (id: string) => members.reduce((a, m) => a + (m.info.attempts[id] || 0), 0)
  const chart = courses
    .map((id) => ({
      id,
      n: members.filter((m) => m.info.courses.includes(id)).length,
      papers: attempts(id),
    }))
    .sort((a, b) => b.n - a.n)
  const total = chart.reduce((a, v) => a + v.papers, 0)
  const visits = members.reduce((n, m) => n + m.visits, 0)
  const questions: Record<string, [number, number]> = {}
  for (const m of members)
    for (const [id, [n, w]] of Object.entries(m.info.questions)) {
      if (!id.startsWith(code + '.')) continue
      const row = (questions[id] ??= [0, 0])
      row[0] += n
      row[1] += w
    }
  const sorted = Object.entries(questions)
    .filter(([, v]) => v[1] > 0)
    .sort(([, a], [, b]) => b[1] / b[0] - a[1] / a[0] || b[0] - a[0])
  const actions: Page[] = owner
    ? ['courses', 'papers', 'questions', 'materials', 'notices']
    : ['papers', 'questions', 'materials']
  return (
    <>
      {!more && (
        <div className="hero-admin">
          <StillLife />
          <div>
            <b>
              {owner ? 'Chủ quản' : 'Cộng tác viên'} · {data.site.term}
            </b>
            <h2>Quản lý {data.site.name}</h2>
            <p>
              {courses.length} môn học · {data.library.papers.length} đề bổ sung ·{' '}
              {data.library.resources.length} học liệu bổ sung
            </p>
          </div>
          <button onClick={() => go('papers')}>
            Quản lý đề thi <Icon name="go" />
          </button>
        </div>
      )}
      {owner && (
        <div className="metrics">
          <Metric n={members.length} label="Tài khoản" icon="cap" />
          <Metric n={visits} label="Lượt truy cập" icon="chart" />
          <Metric n={total} label="Bài đã nộp" icon="paper" />
          <Metric
            n={members.filter((m) => Date.now() - m.seen < 604800000).length}
            label="Hoạt động 7 ngày"
            icon="clock"
          />
        </div>
      )}
      <div className={owner ? 'split' : 'stack'}>
        {owner && (
          <section className="box">
            <h2>Mức độ ôn tập</h2>
            <small>Số tài khoản có tiến độ theo môn</small>
            <div className="bars">
              {chart.map(({ id, n, papers }) => (
                <div key={id}>
                  <b>{id}</b>
                  <div>
                    <span style={{ width: (100 * n) / Math.max(1, chart[0].n) + '%' }} />
                  </div>
                  <strong>{n}</strong>
                  <small>{papers} bài</small>
                </div>
              ))}
            </div>
            {!more && (
              <button className="quiet" onClick={() => go('analytics')}>
                Xem tỷ lệ sai →
              </button>
            )}
          </section>
        )}
        {more ? (
          <section className="box">
            <h2>Hoạt động gần đây</h2>
            {members.slice(0, 6).map((m) => (
              <div className="item" key={m.uid}>
                <b className="grow">{m.name}</b>
                <small>{when(m.seen)}</small>
              </div>
            ))}
            {!members.length && <p>Chưa có lượt học đã đăng nhập.</p>}
          </section>
        ) : (
          <section className="box">
            <h2>Truy cập nhanh</h2>
            {actions.map((a) => (
              <button key={a} className="quick-link" onClick={() => go(a)}>
                <Icon name={labels[a][1]} />
                {labels[a][0]}
                <Icon name="go" />
              </button>
            ))}
          </section>
        )}
      </div>
      {more && (
        <div className="box stack">
          <div className="toolsrow">
            <h2 className="grow">Câu có tỷ lệ sai cao</h2>
            <select aria-label="Chọn môn thống kê" value={code} onChange={(e) => choose(e.target.value)}>
              {courses.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          {sorted.slice(0, 30).map(([id, [n, w]]) => (
            <div className="item" key={id}>
              <div className="grow">
                <small>{id}</small>
                <b>
                  {data.library.edits[id]?.[0] ||
                    names[id] ||
                    data.library.papers.flatMap((p) => p.questions).find((q) => code + '.' + q.id === id)
                      ?.prompt ||
                    'Câu đã gỡ'}
                </b>
              </div>
              <small>
                {w}/{n} lượt sai
              </small>
              <b className="tag">{Math.round((w * 100) / n)}%</b>
            </div>
          ))}
          {!sorted.length && <p>Chưa ghi nhận câu trả lời sai cho môn này.</p>}
          <small>
            Ghi nhận lượt truy cập cách nhau ít nhất 30 phút trên cùng trình duyệt của người đăng nhập
            Google. Số liệu lấy từ tiến độ còn lưu và có thể cập nhật chậm. Chỉ tính câu trắc nghiệm có
            dữ liệu. EC229 dùng lần làm gần nhất, IS336 dùng tối đa 15 bài lưu gần đây. Điểm tự luận
            không dùng để tính tỷ lệ sai.
          </small>
        </div>
      )}
      {owner && (
        <small>
          Số liệu từ tài khoản Google đã mở bản mới. Một lượt truy cập được tính mỗi 30 phút trên từng
          trình duyệt. Số bài dựa trên lịch sử còn lưu. Thống kê có thể cập nhật chậm và không dùng để
          chấm điểm.
        </small>
      )}
    </>
  )
}
function Studio({ session, auth, user }: { session: Remote; auth: Account; user: AuthUser }) {
  const [state, set] = useState(session),
    [dirty, mark] = useState(false),
    [busy, wait] = useState(false),
    [msg, tell] = useState('')
  const [code, choose] = useState('EC213'),
    [page, select] = useState<Page>('overview')
  const tabs = state.owner ? pageKeys : limited
  const { data } = state
  useEffect(() => {
    function leave(e: BeforeUnloadEvent) {
      if (dirty) {
        e.preventDefault()
        e.returnValue = true
      }
    }
    addEventListener('beforeunload', leave)
    return () => removeEventListener('beforeunload', leave)
  }, [dirty])
  function change(fn: (d: Publication) => void) {
    const next = structuredClone(data)
    fn(next)
    set({ ...state, data: next })
    mark(true)
    tell('Bản nháp chỉ lưu trong tab này. Bấm Xuất bản để áp dụng cho người học.')
  }
  function go(next: Page) {
    select(next)
    scrollTo(0, 0)
    tell('')
  }
  async function refresh() {
    if (dirty && !confirm('Tải lại sẽ bỏ các thay đổi chưa xuất bản. Tiếp tục?')) return
    wait(true)
    try {
      set(await load(user))
      mark(false)
      tell('Đã tải dữ liệu mới nhất.')
    } catch (e) {
      tell(String(e))
    } finally {
      wait(false)
    }
  }
  async function save() {
    if (
      !confirm(
        data.site.maintenance
          ? 'Xuất bản và bật bảo trì trang học?'
          : 'Xuất bản các thay đổi cho người học?',
      )
    )
      return
    wait(true)
    try {
      const version = await publish(user, data, state.version, state.owner)
      set({ ...state, version })
      mark(false)
      tell('Đã xuất bản. Các thiết bị khác nhận bản mới khi mở lại sau tối đa 5 phút.')
    } catch (e) {
      tell('Chưa xuất bản. ' + (e instanceof Error ? e.message : 'Hãy kiểm tra kết nối.'))
    } finally {
      wait(false)
    }
  }
  return (
    <div className="studio">
      <aside className="rail">
        <a className="brand" href="./">
          <img src="assets/uit-book.svg" alt="" />
          <div>
            Ôn thi UIT<small>Quản trị</small>
          </div>
        </a>
        <nav>
          {tabs.map((p) => (
            <button key={p} aria-current={page === p ? 'page' : undefined} onClick={() => go(p)}>
              <Icon name={labels[p][1]} />
              {labels[p][0]}
            </button>
          ))}
        </nav>
        <div className="who">
          <small>{state.owner ? 'Chủ quản' : 'Cộng tác viên'}</small>
          <b>{user.email}</b>
          <button
            onClick={() => {
              if (!dirty || confirm('Bỏ bản nháp và đăng xuất?')) void auth.logout()
            }}
          >
            Đăng xuất
          </button>
        </div>
      </aside>
      <main>
        <div className="topbar">
          <h1>{labels[page][0]}</h1>
          <div className="toolsrow">
            <a className="act" href="./" target="_blank" rel="noopener">
              Trang học ↗
            </a>
            <ModeButton />
            <button disabled={busy} title="Tải lại" aria-label="Tải lại" onClick={refresh}>
              <Icon name="repeat" />
            </button>
            <button disabled={!dirty || busy} className="primary" onClick={save}>
              {busy ? 'Đang xử lý…' : dirty ? 'Xuất bản •' : 'Xuất bản'}
            </button>
          </div>
        </div>
        {msg && (
          <div className="message" role="status">
            {msg}
          </div>
        )}
        <fieldset className="stack" disabled={busy}>
          {page === 'overview' || page === 'analytics' ? (
            <Reports more={page === 'analytics'} state={state} go={go} />
          ) : page === 'users' ? (
            <People access={state} user={user} refresh={refresh} />
          ) : (
            <Editor key={page + code} {...{ data, update: change, code, choose, page, go }} />
          )}
        </fieldset>
        <div className="bottom">
          <small>
            {state.version
              ? 'Xuất bản lần cuối · ' + when(Date.parse(state.version))
              : 'Đang dùng học liệu đi kèm website'}
          </small>
          <button
            onClick={() => {
              if (!dirty || confirm('Bỏ bản nháp và đăng xuất?')) void auth.logout()
            }}
          >
            Đăng xuất
          </button>
        </div>
      </main>
    </div>
  )
}
function Gate({ children }: { children: ReactNode }) {
  return (
    <main className="studio login">
      <StillLife />
      <section className="box stack">
        <a className="brand" href="./">
          <img src="assets/uit-book.svg" alt="" />
          Ôn thi UIT
        </a>
        <h1>Trang quản trị</h1>
        {children}
        <a href="./">← Về trang học</a>
      </section>
    </main>
  )
}
function Admin() {
  const [user, setUser] = useState<AuthUser | null>(null),
    [auth, setAuth] = useState<Account>(),
    [session, setSession] = useState<Remote>(),
    [msg, tell] = useState('Đang kiểm tra quyền truy cập…')
  useEffect(() => {
    let serial = 0,
      stop: (() => void) | undefined
    if (window.studyStore?.link) {
      tell(
        'Máy liên kết bằng mã hoặc QR không dùng được quyền quản trị. Hãy mở trên thiết bị đăng nhập Google.',
      )
      return
    }
    account()
      .then((a) => {
        setAuth(a)
        stop = a.watchUser((u) => {
          const token = ++serial
          setSession(undefined)
          setUser(u)
          if (!u) {
            if (window.studyStore?.uid) {
              window.studyStore.switchTo('')
              return
            }
            tell('Dùng tài khoản Google đã được chủ quản cấp quyền.')
            return
          }
          tell('Đang kiểm tra quyền truy cập…')
          load(u)
            .then((d) => {
              if (serial === token) setSession(d)
            })
            .catch((e) => {
              if (serial === token) tell(e instanceof Error ? e.message : 'Không thể mở trang quản trị.')
            })
        })
      })
      .catch(() => tell('Chưa kết nối được Google. Kiểm tra mạng rồi tải lại.'))
    return () => {
      serial++
      stop?.()
    }
  }, [])
  if (session && user && auth) return <Studio session={session} user={user} auth={auth} />
  return (
    <Gate>
      <p>{msg}</p>
      {auth &&
        (user ? (
          <>
            <small>{user.email}</small>
            <button onClick={() => auth.logout()}>Đăng xuất</button>
          </>
        ) : (
          <button
            className="primary"
            onClick={() =>
              auth.login().catch(() => tell('Chưa đăng nhập. Kiểm tra cửa sổ Google và thử lại.'))
            }
          >
            Đăng nhập bằng Google
          </button>
        ))}
    </Gate>
  )
}
createRoot(document.body).render(<Admin />)
