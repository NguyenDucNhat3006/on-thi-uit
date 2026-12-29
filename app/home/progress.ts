import { extraCourses, library, publication } from '../portal/public'
import { studyKey, bank, topics, brands, type Learning } from '../study/marketing'
import oldCrm from './crm-archive.json'
import { type CourseId, ids, marksKey, essayKey, store } from '../shared/store'
import { index, ml } from './search'

type Bag<T = unknown> = Record<string, T>
type Run = { end?: number; due?: number; closed?: boolean; scored?: boolean }
type Session = { exam: boolean; code: number; end: number }
interface Study {
  EC229: { known?: Bag; runs?: Bag<Run>; saved?: Bag; q?: Bag; draft?: Bag }
  IS336: {
    seen?: Bag
    wrong?: Bag
    live?: Run
    stars?: Bag
    history?: unknown[]
    essay?: Bag
    case?: Bag
  }
  EC204: Partial<Learning>
  CS114: Bag
  EC312: { done?: Bag; exam?: Bag<Run>; marks?: Bag; draft?: Bag }
  EC213: {
    done?: Session[]
    known?: number[]
    errors?: number[]
    active?: Bag<Session>
    saved?: number[]
  }
}
type Stat = { n: number; total: number; label: string; info: string }
type Running = { code: CourseId; path: string; end: number }
const count = (items?: object) => Object.keys(items || {}).length

export function snapshot() {
  let restricted = false
  function read<T extends object>(key: string): T {
    try {
      return JSON.parse(store.getItem(key) ?? '{}') ?? {}
    } catch {
      restricted = true
      return {} as T
    }
  }
  const data: Study = {
    EC229: read('ec229-r11-study-v1'),
    IS336: read('IS336-full-24'),
    EC204: read(studyKey),
    CS114: read(marksKey),
    EC312: read('ec312.r12.final.3'),
    EC213: read('ec213.crm.final.75.v1'),
  }
  const archive = read<Study['EC213']>('ec213.crm.study.1')
  const last = read<{ id?: CourseId; path?: string }>('uit.last-subject')
  const { EC229: law, IS336: erp, EC312: design, EC213: crm } = data
  const marks: Record<CourseId, Bag | undefined> = {
    EC229: law.saved,
    IS336: erp.stars,
    EC204: data.EC204.saved,
    CS114: data.CS114,
    EC312: design.marks,
    EC213: Object.fromEntries((crm.saved || []).map((i) => [i, true])),
  }
  const saved = index
    .filter((t) => t.marker && marks[t.id]?.[t.marker])
    .sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
  if (ids.includes('EC213'))
    for (const id of archive.saved || [])
      saved.push({
        id: 'EC213',
        marker: 'old' + id,
        search: 'crm',
        title: String(oldCrm.questions[id]?.[1] || 'CRM bản cũ · Câu ' + (id + 1)),
        type: 'Đã lưu trước khi đổi đề',
        path: 'archive/q/' + id,
      })
  const written = [0, 0]
  for (const [i, [, , original, extra]] of ml.entries()) {
    for (const [m, length] of [original, extra].entries()) {
      for (let j = 0; j < length; j++) {
        try {
          if (store.getItem(essayKey(i, !!m, j))?.trim()) written[m]++
        } catch {
          restricted = true
        }
      }
    }
  }
  const lawDone = Object.values(law.runs || {}).filter((r) => r.end).length
  const papers = Object.values(design.exam || {})
  const crmDone = (crm.done || []).filter((s) => s.exam)
  const stats: Record<CourseId, Stat> = {
    EC204: {
      n: count(data.EC204.known),
      total: topics.length + brands.length,
      label: 'Chủ đề và tình huống đã nắm',
      info:
        count(data.EC204.answers) +
        '/' +
        bank.length +
        ' câu đã làm · ' +
        count(data.EC204.draft) +
        ' bài viết',
    },
    EC229: {
      n: Object.values(law.known || {}).filter(Boolean).length,
      total: 60,
      label: 'Chủ đề đã nhớ',
      info: lawDone + '/12 đề đã nộp',
    },
    IS336: {
      n: count(erp.seen),
      total: 152,
      label: 'Câu trắc nghiệm đã làm',
      info: count(erp.wrong) + ' câu trong sổ sai',
    },
    CS114: {
      n: written[0],
      total: 36,
      label: 'Ý đã viết trong đề gốc',
      info: written[1] + '/20 câu lý thuyết đã viết',
    },
    EC213: {
      n: new Set(crmDone.filter((s) => s.code >= 0).map((s) => s.code)).size,
      total: 6,
      label: 'Đề thi thử đã nộp',
      info: count(crm.known) + '/45 thẻ đã thuộc · ' + count(crm.errors) + ' câu sai',
    },
    EC312: {
      n: Object.values(design.done || {}).filter((v) => v === 1).length,
      total: 129,
      label: 'Bài đã nắm',
      info: papers.filter((e) => e.scored).length + '/12 đề đã chấm',
    },
  }
  const practiced = {
    EC204: count(data.EC204.answers) + count(data.EC204.draft),
    EC229: count(law.q) + count(law.runs) + count(law.draft),
    IS336: count(erp.essay) + count(erp.case) + (erp.live ? 1 : 0),
    CS114: written[1],
    EC312: count(design.exam) + count(design.done) + count(design.draft),
    EC213: count(crm.done) + count(crm.active) + count(crm.known),
  }
  const work = read<{
    runs?: Record<string, { submitted?: number; course: string; end: number }>
    known?: Record<string, boolean>
  }>('uit.library')
  const extraStats: Record<string, { n: number; total: number; known: number; active: boolean }> = {}
  for (const code of [...ids, ...extraCourses]) {
    const rows = library.papers.filter((p) => p.course === code && !p.hidden)
    const runs = rows.map((p) => work.runs?.[p.id + '-' + p.revision])
    const known = library.resources.filter((r) => r.course === code && !r.hidden && work.known?.[r.id]).length
    extraStats[code] = {
      n: runs.filter((x) => x?.submitted).length,
      total: rows.length,
      known,
      active: runs.some(Boolean) || known > 0,
    }
  }
  const submitted =
    Object.values(work.runs || {}).filter((x) => x.submitted).length +
    lawDone +
    count(erp.history) +
    papers.filter((e) => e.closed).length +
    crmDone.length
  const started =
    extraCourses.filter((k) => extraStats[k].active).length +
    ids.filter((k) => extraStats[k].active || stats[k].n || practiced[k] || saved.some((t) => t.id === k))
      .length
  const running: Running[] = []
  function live(code: CourseId, path: string, end?: number) {
    if (
      publication.courses[code] &&
      !publication.courses[code].hidden &&
      typeof end === 'number' &&
      Number.isFinite(end)
    )
      running.push({ code, path, end })
  }
  for (const [i, e] of Object.entries(law.runs || {}))
    if (!e.end && /^\d+$/.test(i)) live('EC229', 'exam/' + i, e.due)
  if (erp.live) live('IS336', 'page/6', erp.live.end)
  for (const [i, e] of Object.entries(design.exam || {}))
    if (!e.closed && /^\d+$/.test(i)) live('EC312', 'run/' + i, e.end)
  for (const [key, e] of Object.entries(crm.active || {}))
    if (e.exam && e.end && /^exam(-1|[0-5])$/.test(key)) live('EC213', 'resume/' + key, e.end)
  for (const [key, e] of Object.entries(archive.active || {}))
    if (e.exam && e.end && /^exam(-1|[0-5])$/.test(key)) live('EC213', 'archive/resume/' + key, e.end)
  for (const p of library.papers) {
    const run = work.runs?.[p.id + '-' + p.revision]
    if (!p.hidden && run?.end && !run.submitted) live(p.course as CourseId, 'library/' + p.id, run.end)
  }
  return { last, extraStats, stats, submitted, started, saved, running, restricted }
}
export type Snapshot = ReturnType<typeof snapshot>
