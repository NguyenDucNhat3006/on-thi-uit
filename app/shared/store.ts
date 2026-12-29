import type defaults from './courses.json'
import { publication } from '../portal/public'
import { builtins, lesson } from '../portal/model'
const courses = publication.courses as typeof defaults
export { courses }
export type CourseId = keyof typeof courses
export const ids = builtins.filter((k) => !publication.courses[k].hidden) as CourseId[]
export const url = (id: CourseId, path = '') =>
  !builtins.includes(id) || path.startsWith('library/')
    ? lesson(id, path.replace(/^library\//, ''))
    : id === 'EC213' && path.startsWith('archive/')
      ? 'ec213.html?archive=1#' + path.slice(8)
      : id.toLowerCase() + '.html' + (path ? '#' + path : '')
declare global {
  interface Window {
    studyStore: {
      uid: string
      link: unknown
      switchTo(next: string): void
      removeItem(key: string): void
      getItem(key: string): string | null
      setItem(key: string, value: string): void
    }
  }
}
export const store = window.studyStore
export const marksKey = 'uit.cs114.bookmarks'
export const essayKey = (i: number, extra: boolean, j: number) =>
  'essay114.' + [i, Number(extra), j].join('-')
export function remember(id: CourseId, path: string) {
  try {
    store.setItem('uit.last-subject', JSON.stringify({ id, path }))
  } catch {
    /* Restricted storage */
  }
  const nav = document.querySelector<HTMLElement>('.uit-bar .uit-nav')
  const active = nav?.querySelector<HTMLElement>('.current,.on,.active')
  if (nav && active && nav.scrollWidth > nav.clientWidth)
    nav.scrollLeft = active.offsetLeft - nav.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2
}
export function connectCloud() {
  if (store?.uid && !store.link) import('../portal/metrics').then((m) => m.collect()).catch(() => {})

  // The account menu only mounts after React has committed the header.
  const src = new URL('js/cloud.js?v=6', location.href)
  import(/* @vite-ignore */ src.href).catch(() => {
    const notice = document.getElementById('storage')
    if (notice) notice.textContent = 'Chưa kết nối được dịch vụ đồng bộ. Bài làm vẫn được lưu trên máy.'
  })
}
