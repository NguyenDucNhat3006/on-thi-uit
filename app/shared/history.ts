import type { CourseId } from './store'
let home = 'home'
const path = () => location.hash.slice(1) || home
export function initializeHistory(id: CourseId) {
  home = id === 'IS336' ? 'page/0' : 'home'
  const navigation = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined
  // A direct visit from search / saved work needs a subject overview before it.
  if (
    path() !== home &&
    /^[a-zA-Z0-9_/-]+$/.test(path()) &&
    navigation?.type === 'navigate' &&
    !history.state?.uitRoute
  ) {
    const destination = location.hash
    history.replaceState({ uitRoute: true }, '', '#' + home)
    history.pushState({ uitRoute: true }, '', destination)
  }
  const listFilter = () => document.querySelector<HTMLSelectElement>('#u-state,#paper-filter,#filter')
  document.addEventListener(
    'click',
    (e) => {
      if (path() !== home || !(e.target instanceof Element) || !e.target.closest('a,button')) return
      const select = listFilter()
      if (select)
        history.replaceState({ ...history.state, uitList: { filter: select.value, y: scrollY } }, '')
    },
    true,
  )
  function restoreList() {
    const list = history.state?.uitList
    if (!list || path() !== home) return
    requestAnimationFrame(() => {
      if (path() !== home) return
      const select = listFilter()
      if (!select) return
      if (select.value !== list.filter && [...select.options].some((o) => o.value === list.filter)) {
        select.value = list.filter
        select.dispatchEvent(new Event('change', { bubbles: true }))
      }
      scrollTo({ top: list.y, behavior: 'instant' })
    })
  }
  addEventListener('hashchange', restoreList)
  addEventListener('pageshow', restoreList)
}
// Keep one history entry per activity. Moving between questions only updates that entry.
export function courseHistory(
  remember: ((next: string) => void) | null,
  section: (path: string) => string,
) {
  let restoring = false
  function record(next: string, replace = false) {
    if (next !== location.hash.slice(1)) {
      if (!restoring && !replace && section(path()) !== section(next))
        history.pushState({ uitRoute: true }, '', '#' + next)
      else history.replaceState({ ...history.state, uitRoute: true }, '', '#' + next)
    }
    remember?.(next)
  }
  function start(render: () => void) {
    function restore() {
      restoring = true
      try {
        render()
      } finally {
        restoring = false
      }
    }
    addEventListener('hashchange', restore)
    restore()
    return () => removeEventListener('hashchange', restore)
  }
  return { record, start }
}
