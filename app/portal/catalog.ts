import { fingerprint, splitText } from '../../src/chunks'
import type { Library, Publication } from './model'

// The small catalog preserves display order. Each course owns independent content pages.
export type Catalog = {
  version: 2
  parts: Record<string, string[]>
  papers: string[]
  resources: string[]
}
const emptyLibrary = (): Library => ({ papers: [], resources: [], edits: {} })
export function contentKey(course: string, i: number) {
  return course + '.' + String(i).padStart(2, '0')
}
export function readCatalog(raw: string): Catalog {
  const data: Catalog = JSON.parse(raw)
  if (
    data.version !== 2 ||
    !Array.isArray(data.papers) ||
    !Array.isArray(data.resources) ||
    !data.parts ||
    Object.entries(data.parts).some(
      ([course, digests]) =>
        !/^[A-Z][A-Z0-9_-]{1,17}$/.test(course) ||
        !Array.isArray(digests) ||
        !digests.length ||
        digests.length > 99 ||
        digests.some((s) => typeof s !== 'string' || !/^[0-9a-f]{64}$/.test(s)),
    )
  )
    throw Error('Mục lục không hợp lệ.')
  return data
}

export async function partition({ courses, library }: Publication) {
  const grouped = new Map<string, Library>()
  function section(course: string) {
    if (!Object.hasOwn(courses, course)) throw Error('Môn học không tồn tại.')
    if (!grouped.has(course)) grouped.set(course, emptyLibrary())
    return grouped.get(course)!
  }
  for (const r of library.resources) section(r.course).resources.push(r)
  for (const p of library.papers) section(p.course).papers.push(p)
  for (const [key, fields] of Object.entries(library.edits))
    section(key.split('.')[0]).edits[key] = fields
  const catalog: Catalog = {
    version: 2,
    parts: {},
    papers: library.papers.map((p) => p.id),
    resources: library.resources.map((r) => r.id),
  }
  const pages = new Map<string, string>()
  for (const [course, lib] of grouped) {
    const pieces = splitText(JSON.stringify(lib), 300000)
    if (pieces.length > 99) throw Error('Môn ' + course + ' đã đạt giới hạn 99 phần học liệu.')
    catalog.parts[course] = await Promise.all(pieces.map(fingerprint))
    pieces.forEach((contents, i) => pages.set(contentKey(course, i), contents))
  }
  if (new TextEncoder().encode(JSON.stringify(catalog)).length > 790000)
    throw Error('Mục lục quá lớn.')
  return { catalog, pages }
}

export async function assemble(
  catalog: Catalog,
  read: (key: string, hash: string) => Promise<string>,
  only?: string,
) {
  const result = emptyLibrary()
  const jobs = Object.entries(catalog.parts).filter(([id]) => !only || id === only)
  // Bound parallel requests when there are many subjects.
  for (let offset = 0; offset < jobs.length; offset += 5) {
    await Promise.all(
      jobs.slice(offset, offset + 5).map(async ([course, hashes]) => {
        const chunks: string[] = []
        for (const [index, hash] of hashes.entries()) {
          const text = await read(contentKey(course, index), hash)
          if ((await fingerprint(text)) !== hash)
            throw Error('Học liệu vừa thay đổi. Hãy tải lại trang.')
          chunks.push(text)
        }
        const item: Library = JSON.parse(chunks.join(''))
        if (
          [...item.resources, ...item.papers].some((p) => p.course !== course) ||
          Object.keys(item.edits).some((k) => !k.startsWith(course + '.'))
        )
          throw Error('Học liệu không khớp với môn học.')
        result.resources.push(...item.resources)
        result.papers.push(...item.papers)
        Object.assign(result.edits, item.edits)
      }),
    )
  }
  for (const kind of ['papers', 'resources'] as const) {
    const order = new Map(catalog[kind].map((id, i) => [id, i]))
    if ((!only && order.size !== result[kind].length) || result[kind].some((r) => !order.has(r.id)))
      throw Error('Thiếu học liệu.')
    result[kind].sort((a, b) => order.get(a.id)! - order.get(b.id)!)
  }
  return result
}
