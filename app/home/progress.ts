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
    CS114: read(marksKey),
    EC312: read('ec312.r12.final.3'),
    EC213: read('ec213.crm.study.1'),
  }
  const last = read<{ id?: CourseId; path?: string }>('uit.last-subject')
  const { EC229: law, IS336: erp, EC312: design, EC213: crm } = data
  const marks: Record<CourseId, Bag | undefined> = {
    EC229: law.saved,
    IS336: erp.stars,
    CS114: data.CS114,
    EC312: design.marks,
    EC213: Object.fromEntries((crm.saved || []).map((i) => [i, true])),
  }
  const saved = index
    .filter((t) => t.marker && marks[t.id]?.[t.marker])
    .sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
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
    EC229: count(law.q) + count(law.runs) + count(law.draft),
    IS336: count(erp.essay) + count(erp.case) + (erp.live ? 1 : 0),
    CS114: written[1],
    EC312: count(design.exam) + count(design.done) + count(design.draft),
    EC213: count(crm.done) + count(crm.active) + count(crm.known),
  }
  const submitted = lawDone + count(erp.history) + papers.filter((e) => e.closed).length + crmDone.length
  const started = ids.filter((k) => stats[k].n || practiced[k] || saved.some((t) => t.id === k)).length
  const running: Running[] = []
  function live(code: CourseId, path: string, end?: number) {
    if (typeof end === 'number' && Number.isFinite(end)) running.push({ code, path, end })
  }
  for (const [i, e] of Object.entries(law.runs || {}))
    if (!e.end && /^\d+$/.test(i)) live('EC229', 'exam/' + i, e.due)
  if (erp.live) live('IS336', 'page/6', erp.live.end)
  for (const [i, e] of Object.entries(design.exam || {}))
    if (!e.closed && /^\d+$/.test(i)) live('EC312', 'run/' + i, e.end)
  for (const [key, e] of Object.entries(crm.active || {}))
    if (e.exam && e.end && /^exam(-1|[0-5])$/.test(key)) live('EC213', 'resume/' + key, e.end)
  return { last, stats, submitted, started, saved, running, restricted }
}
export type Snapshot = ReturnType<typeof snapshot>
