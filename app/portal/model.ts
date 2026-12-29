import { assemble, contentKey, partition, readCatalog } from './catalog'
import { fingerprint } from '../../src/chunks'
import defaults from '../shared/courses.json'

export type Course = { name: string; desc: string; alias: string; time: string; hidden?: boolean }
export type Question = {
  id: string
  prompt: string
  options: string[]
  answer: number
  explain: string
}
export type Paper = {
  id: string
  course: string
  title: string
  minutes: number
  questions: Question[]
  hidden?: boolean
  revision: number
}
export type Resource = {
  id: string
  course: string
  title: string
  kind: 'card' | 'note' | 'pdf'
  body: string
  url: string
  hidden?: boolean
}
export type Notice = { id: string; title: string; body: string; visible: boolean }
export type Site = {
  facebook?: string
  instagram?: string
  github?: string
  name: string
  title: string
  term: string
  author: string
  logo: string
  maintenance: boolean
  message: string
  notices: Notice[]
}
export type Library = { papers: Paper[]; resources: Resource[]; edits: Record<string, string[]> }
export type Publication = { site: Site; courses: Record<string, Course>; library: Library }
export const builtins: string[] = Object.keys(defaults)
export const initial = (): Publication => ({
  site: {
    name: 'Ôn thi UIT',
    title: 'Ôn thi cuối kỳ',
    term: 'Năm 3 · Học kỳ 5',
    author: 'Nguyễn Đức Nhật',
    logo: '',
    maintenance: false,
    message: 'Trang đang bảo trì. Bạn có thể quay lại sau.',
    notices: [],
  },
  courses: structuredClone(defaults),
  library: { papers: [], resources: [], edits: {} },
})
export const genId = () => crypto.randomUUID()
export function safeLink(url: string) {
  try {
    return new URL(url).protocol === 'https:' ? url : ''
  } catch {
    return ''
  }
}
export const validLogo = (v: string) =>
  /^data:image\/(?:png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length < 72000
export function validate(d: Publication) {
  const { site, courses, library } = d
  for (const link of [site.facebook, site.instagram, site.github])
    if (link && !safeLink(link)) throw Error('Liên kết mạng xã hội cần dùng HTTPS.')
  if (
    !Array.isArray(site.notices) ||
    !Array.isArray(library.papers) ||
    !Array.isArray(library.resources) ||
    typeof site.message !== 'string' ||
    site.notices.some((n) => typeof n.body !== 'string')
  )
    throw Error('Kiểm tra thông báo và thư viện.')
  if (
    !site.name.trim() ||
    !site.title.trim() ||
    !site.term.trim() ||
    !site.author.trim() ||
    (site.logo && !validLogo(site.logo))
  )
    throw Error('Kiểm tra thông tin website và logo.')
  if (!builtins.every((k) => Object.hasOwn(courses, k))) throw Error('Thiếu môn học gốc.')
  for (const [k, c] of Object.entries(courses))
    if (
      !/^[A-Z][A-Z0-9_-]{1,17}$/.test(k) ||
      !c.name.trim() ||
      typeof c.desc !== 'string' ||
      typeof c.alias !== 'string' ||
      typeof c.time !== 'string'
    )
      throw Error('Kiểm tra mã và tên môn học.')
  if (!Object.values(courses).some((x) => !x.hidden))
    throw Error('Cần ít nhất một môn đang hiển thị.')
  const ids = new Set<string>()
  for (const item of [...library.resources, ...library.papers, ...site.notices]) {
    if (!item.title.trim() || !item.id || ids.has(item.id) || !/^[-\w]+$/.test(item.id))
      throw Error('Kiểm tra tiêu đề hoặc mã nội dung.')
    if ('course' in item && !Object.hasOwn(courses, item.course))
      throw Error('Môn học không tồn tại.')
    ids.add(item.id)
  }
  for (const r of library.resources) {
    if (
      !['card', 'note', 'pdf'].includes(r.kind) ||
      typeof r.body !== 'string' ||
      typeof r.url !== 'string'
    )
      throw Error('Học liệu không hợp lệ.')
    if ((r.url && !safeLink(r.url)) || (r.kind === 'pdf' && !r.url))
      throw Error('Đường dẫn tài liệu cần bắt đầu bằng https://')
    if (!r.body.trim() && r.kind !== 'pdf') throw Error('Hãy nhập nội dung học liệu.')
  }
  for (const p of library.papers) {
    if (
      !Array.isArray(p.questions) ||
      !p.questions.length ||
      !Number.isInteger(p.minutes) ||
      p.minutes < 0 ||
      p.minutes > 360 ||
      !Number.isInteger(p.revision)
    )
      throw Error('Đề cần câu hỏi và thời gian từ 0 đến 360 phút.')
    const seen = new Set<string>()
    for (const q of p.questions) {
      if (!Array.isArray(q.options) || !q.id || !/^[-\w]+$/.test(q.id) || seen.has(q.id))
        throw Error('Mã câu hỏi không hợp lệ.')
      seen.add(q.id)
      if (
        !q.prompt.trim() ||
        !q.explain.trim() ||
        (q.options.length &&
          (q.options.length !== 4 ||
            q.options.some((v) => !v.trim()) ||
            !Number.isInteger(q.answer) ||
            !q.options[q.answer]))
      )
        throw Error('Điền đủ câu hỏi, đáp án và lời giải.')
    }
  }
  for (const [k, v] of Object.entries(library.edits)) {
    if (
      !/^[A-Z0-9]+[.][a-z]+[.][\d-]+$/.test(k) ||
      !Array.isArray(v) ||
      v.some((x) => typeof x !== 'string')
    )
      throw Error('Dữ liệu câu hỏi không hợp lệ.')
  }
  for (const [k, max] of [
    ['site', 95000],
    ['courses', 45000],
  ] as const) {
    if (new TextEncoder().encode(JSON.stringify(d[k])).length > max)
      throw Error('Cấu hình website hoặc danh sách môn học vượt kích thước cho phép.')
  }
}
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .trim()
export const lesson = (course: string, id = '') => 'library.html#' + course + (id ? '/' + id : '')
export type AuthUser = {
  uid: string
  email: string
  displayName: string
  getIdToken: () => Promise<string>
}
export type Account = {
  watchUser: (fn: (user: AuthUser | null) => void) => () => void
  login: () => Promise<unknown>
  logout: () => Promise<void>
}
const script = (path: string) =>
  import(/* @vite-ignore */ new URL('js/' + path, location.href).href)
const config = script('firebase-config.js?v=1')
  .then((m) => m.firebaseConfig)
  .catch(() => null)
export async function account(): Promise<Account> {
  const driver = await script('firebase-driver.js?v=6')
  return driver.connect(await config, null)
}
type Fields = Record<
  string,
  {
    stringValue?: string
    integerValue?: string
    timestampValue?: string
    arrayValue?: { values: { stringValue: string }[] }
  }
>
export type Document = { name: string; fields: Fields; updateTime: string }
export const str = (s: string) => ({ stringValue: s })
export const value = (d: Document, k: string) => d.fields[k]?.stringValue || ''
export class ApiError extends Error {
  constructor(readonly status: number) {
    super(
      status === 403
        ? 'Tài khoản không có quyền thực hiện thao tác này.'
        : status === 409 || status === 400
          ? 'Dữ liệu đã thay đổi hoặc không hợp lệ. Tải lại trước khi chỉnh sửa.'
          : 'Không kết nối được máy chủ. Hãy thử lại.',
    )
  }
}
async function endpoint() {
  const c = await config
  if (!c) throw Error('Thiếu cấu hình kết nối')
  const host =
    c.projectId === 'demo-uit-study' && ['127.0.0.1', 'localhost'].includes(location.hostname)
      ? 'http://127.0.0.1:18080'
      : 'https://firestore.googleapis.com'
  const base = 'projects/' + c.projectId + '/databases/(default)/documents'
  return { url: host + '/v1/' + base, base }
}
export async function api<T>(
  path: string,
  user?: AuthUser,
  body?: unknown,
  method = body ? 'POST' : 'GET',
): Promise<T> {
  const { url } = await endpoint()
  const response = await fetch(url + path, {
    method,
    cache: 'no-store',
    signal: AbortSignal.timeout(user ? 16000 : 2300),
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(user ? { Authorization: 'Bearer ' + (await user.getIdToken()) } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) throw new ApiError(response.status)
  return response.json()
}
export async function get(path: string, user?: AuthUser) {
  try {
    return await api<Document>('/' + path, user)
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null
    throw e
  }
}
export async function list(path: string, user: AuthUser) {
  let token = '',
    items: Document[] = []
  do {
    const r = await api<{ documents?: Document[]; nextPageToken?: string }>(
      '/' + path + '?pageSize=300&pageToken=' + encodeURIComponent(token),
      user,
    )
    items = items.concat(r.documents || [])
    token = r.nextPageToken || ''
  } while (token)
  return items
}
export async function commit(user: AuthUser, path: string, fields: Fields, extra: object = {}) {
  const { base } = await endpoint()
  const r = await api<{ writeResults: { updateTime: string }[] }>(':commit', user, {
    writes: [
      {
        update: { name: base + '/' + path, fields },
        updateMask: { fieldPaths: Object.keys(fields) },
        ...extra,
      },
    ],
  })
  return r.writeResults[0].updateTime
}
export const cacheKey = 'uit.publication.v2'
const contentPrefix = 'publication/live/content/'
export function cache(doc: Document) {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), doc }))
  } catch {
    // Storage may be disabled. Publication on Firestore already succeeded.
    try {
      localStorage.removeItem(cacheKey)
    } catch {}
  }
}

async function readPage(key: string, hash: string, user?: AuthUser) {
  // Public course content only. Keep large documents out of localStorage reserved for drafts.
  const cacheUrl = new URL('./course-cache/' + key, location.href).href
  const storage =
    !user && typeof caches !== 'undefined'
      ? await caches.open('uit-public-content-v2').catch(() => null)
      : null
  const cached = await storage?.match(cacheUrl).catch(() => null)
  if (cached?.headers.get('X-Revision') === hash) {
    const text = await cached.text()
    if ((await fingerprint(text)) === hash) return text
  }
  const row = await get(contentPrefix + key, user)
  if (!row) throw Error('Chưa tải đủ học liệu. Vui lòng tải lại trang.')
  const text = value(row, 'contents')
  if (storage && (await fingerprint(text)) === hash)
    await storage
      .put(cacheUrl, new Response(text, { headers: { 'X-Revision': hash } }))
      .catch(() => {})
  return text
}
// Older publications (including the offline cache) predate the EC204 page.
export function withNewCourses(courses: Publication['courses']) {
  if (!Object.hasOwn(courses, 'EC204')) courses.EC204 = { ...defaults.EC204 }
  return courses
}
export async function parse(
  doc: Document | null,
  user?: AuthUser,
  only?: string,
): Promise<Publication> {
  if (!doc) return initial()
  const catalog = value(doc, 'catalog')
  const data: Publication = {
    site: JSON.parse(value(doc, 'site')),
    courses: withNewCourses(JSON.parse(value(doc, 'courses'))),
    library: catalog
      ? await assemble(readCatalog(catalog), (key, hash) => readPage(key, hash, user), only)
      : JSON.parse(value(doc, 'library')),
  }
  validate(data)
  return data
}
export async function publish(user: AuthUser, data: Publication, version: string, owner: boolean) {
  validate(data)
  const { base } = await endpoint()
  const previous = await get('publication/live', user)
  if ((previous?.updateTime || '') !== version) throw new ApiError(409)
  const raw = previous && value(previous, 'catalog')
  const old = raw ? readCatalog(raw).parts : {}
  const { catalog, pages } = await partition(data)
  const fields: Fields = {
    site: owner ? str(JSON.stringify(data.site)) : previous!.fields.site,
    courses: owner ? str(JSON.stringify(data.courses)) : previous!.fields.courses,
    catalog: str(JSON.stringify(catalog)),
  }
  const name = base + '/publication/live'
  const writes: object[] = [
    {
      update: { name, fields },
      currentDocument: version ? { updateTime: version } : { exists: false },
    },
  ]
  // Fence the entire commit with the previous publication's update time.
  for (const [course, hashes] of Object.entries(catalog.parts)) {
    hashes.forEach((hash, i) => {
      if (old[course]?.[i] === hash) return
      const key = contentKey(course, i)
      writes.push({
        update: {
          name: base + '/' + contentPrefix + key,
          fields: { contents: str(pages.get(key)!) },
        },
      })
    })
  }
  for (const [course, hashes] of Object.entries(old)) {
    for (let i = catalog.parts[course]?.length ?? 0; i < hashes.length; i++)
      writes.push({ delete: base + '/' + contentPrefix + contentKey(course, i) })
  }
  if (writes.length > 450 || new TextEncoder().encode(JSON.stringify({ writes })).length > 9000000)
    throw Error('Lần xuất bản này quá lớn. Hãy chia các thay đổi thành nhiều lần xuất bản.')
  const result = await api<{ writeResults: { updateTime: string }[] }>(':commit', user, { writes })
  const updateTime = result.writeResults[0].updateTime
  cache({ name, fields, updateTime })
  return updateTime
}
