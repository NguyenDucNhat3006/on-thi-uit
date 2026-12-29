import { essayKey } from '../shared/store'
import { account, commit, str, type AuthUser } from './model'

// Only totals and question identifiers go into reports. Never copy notes, answers, drawings or links.
export type Summary = {
  attempts: Record<string, number>
  courses: string[]
  questions: Record<string, [number, number]>
}
type Run = {
  closed?: boolean
  end?: number
  exam?: boolean
  ids?: number[]
  ans?: Record<number, number>
  answers?: Record<number, number>
}
type Progress = {
  runs?: Record<string, Run>
  done?: Run[]
  history?: Run[]
  exam?: Record<string, Run>
  q?: Record<string, boolean>
  answers?: Record<string, number>
}
const keys: Record<string, string> = {
  EC213: 'ec213.crm.final.75.v1',
  EC204: 'ec204.final.v1',
  IS336: 'IS336-full-24',
  EC229: 'ec229-r11-study-v1',
  EC312: 'ec312.r12.final.3',
  CS114: 'uit.cs114.bookmarks',
}
async function summary() {
  const store = window.studyStore
  const info: Summary = { courses: [], attempts: {}, questions: {} }
  function add(key: string, wrong: boolean) {
    const counts = (info.questions[key] ??= [0, 0])
    counts[0]++
    if (wrong) counts[1]++
  }
  for (const [course, key] of Object.entries(keys)) {
    const s: Progress = JSON.parse(store.getItem(key) || '{}')
    if (
      Object.entries(s).some(
        ([k, v]) => !['dark', 'last'].includes(k) && v && typeof v === 'object' && Object.keys(v).length,
      )
    )
      info.courses.push(course)
    switch (course) {
      case 'EC204':
        for (const [i, answer] of Object.entries(s.answers || {})) add('EC204.bank.' + i, answer !== 0)
        break
      case 'EC213':
        info.attempts[course] = (s.done || []).filter((x) => x.exam).length
        for (const x of s.done || [])
          for (const i of x.ids || []) if (i < 180) add('EC213.bank.' + i, x.answers?.[i] !== 0)
        break
      case 'IS336':
        info.attempts[course] = s.history?.length || 0
        for (const x of s.history || [])
          for (const i of x.ids || []) add('IS336.bank.' + i, x.ans?.[i] !== 2)
        break
      case 'EC229':
        info.attempts[course] = Object.values(s.runs || {}).filter((x) => x.end).length
        for (const [i, x] of Object.entries(s.q || {})) add('EC229.bank.' + i, !x)
        break
      case 'EC312':
        info.attempts[course] = Object.values(s.exam || {}).filter((x) => x.closed).length
        break
      case 'CS114':
        if (!info.courses.includes(course)) {
          const chapters = (await import('../home/catalog.json')).default.CS114
          if (
            chapters.some(([, , original, extra], i) =>
              [original, extra].some((n, j) =>
                Array.from({ length: Number(n) }, (_, k) =>
                  store.getItem(essayKey(i, !!j, k))?.trim(),
                ).some(Boolean),
              ),
            )
          )
            info.courses.push(course)
        }
    }
  }
  const runs = JSON.parse(store.getItem('uit.library') || '{}').runs || {}
  for (const run of Object.values(runs) as {
    course: string
    submitted: boolean
    miss?: Record<string, boolean>
  }[]) {
    if (!/^[A-Z][A-Z0-9_-]{1,17}$/.test(run.course)) continue
    if (!info.courses.includes(run.course)) info.courses.push(run.course)
    if (run.submitted) {
      info.attempts[run.course] = (info.attempts[run.course] || 0) + 1
      for (const [k, wrong] of Object.entries(run.miss || {})) add(run.course + '.' + k, wrong)
    }
  }
  return info
}
export async function report(user: AuthUser) {
  if (!user.email || user.uid !== window.studyStore.uid || window.studyStore.link) return
  const key = 'uit.profile.v1.' + user.uid
  const previous = JSON.parse(localStorage.getItem(key) || '{}')
  const now = Date.now()
  const visit = !previous.visit || now - previous.visit >= 1800000
  const data = JSON.stringify(await summary())
  const bytes = new TextEncoder().encode(data)
  if (bytes.length > 32000) return
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).join('.')
  if (!visit && previous.digest === digest) return
  const transforms: object[] = [{ fieldPath: 'seen', setToServerValue: 'REQUEST_TIME' }]
  if (visit) transforms.push({ fieldPath: 'visits', increment: { integerValue: '1' } })
  await commit(
    user,
    'members/' + user.uid,
    {
      name: str((user.displayName || 'Sinh viên').slice(0, 100)),
      email: str(user.email),
      summary: str(data),
    },
    { updateTransforms: transforms },
  )
  // Keep no individual performance data beyond the user's existing study store.
  localStorage.setItem(key, JSON.stringify({ visit: visit ? now : previous.visit, digest }))
}
export async function collect() {
  const { uid, link } = window.studyStore
  if (!uid || link) return
  const auth = await account()
  let timer: number,
    dirty = false,
    last = 0,
    current: AuthUser | null = null
  const send = () => {
    if (!current || !dirty || current.uid !== uid) return
    dirty = false
    last = Date.now()
    report(current).catch(() => {
      dirty = true
    })
  }
  function queue() {
    dirty = true
    clearTimeout(timer)
    timer = window.setTimeout(send, Math.max(3000, last + 120000 - Date.now()))
  }
  auth.watchUser((user) => {
    current = user
    if (user?.uid === uid) queue()
  })
  addEventListener('uit-progress', queue)
  addEventListener('uit-pending', queue)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && Date.now() - last > 30000) send()
  })
}
