import { entries } from '../portal/native'
import { library } from '../portal/public'
import type { lawExam } from '../exams/LawExam'
import content from '../content/ec229.json'
entries('EC229', content, library.edits)
export type LawProps = Parameters<typeof lawExam>[0]
export type Progress = LawProps['state'] & { math: Record<number, boolean>; last: number }
export type Topic = LawProps['notes'][number]
export type Case = LawProps['cases'][number]
export const { data, paths, titles, colors, nav, abbr, sample } = content
export const sums = content.sums as [string, string, number, string, string][]
export const { notes, links } = data
export const tests = data.tests.map((test, n) => ({
  ...test,
  cases: test.cases.map((c, j) => ({ ...c, a: c.a as Case['a'], n, j, id: n * 3 + j })),
}))
export const cases = tests.flatMap((t) => t.cases)
export const items = (c?: number) => notes.filter((x) => !c || c === x.c)
export const num = (n: number) =>
  Number(n.toFixed(6)).toLocaleString('vi-VN', { maximumFractionDigits: 6 })
