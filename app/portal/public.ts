import {
  initial,
  parse,
  get,
  cacheKey,
  cache,
  validate,
  withNewCourses,
  builtins,
  type Document,
  type Publication,
} from './model'

async function readSite(): Promise<Publication> {
  const course =
    location.pathname
      .split('/')
      .pop()
      ?.replace(/\.html$/, '')
      .toUpperCase() || ''
  const only = builtins.includes(course) ? course : undefined
  let cached: Document | undefined
  try {
    const item = JSON.parse(localStorage.getItem(cacheKey) || 'null')
    if (item?.doc) {
      cached = item.doc
      if (Date.now() - item.at < 300000) return await parse(item.doc, undefined, only)
    }
  } catch {}
  for (let attempt = 0; attempt < 2; attempt++) {
    const doc = await get('publication/live').catch(() => null)
    if (!doc) break
    try {
      const data = await parse(doc, undefined, only)
      cache(doc)
      return data
    } catch {
      // A publication can change between two reads. Retry against its new catalog.
    }
  }
  try {
    if (cached) return await parse(cached, undefined, only)
    const legacy = JSON.parse(localStorage.getItem('uit.publication.v1') || 'null')?.data
    if (legacy) {
      withNewCourses(legacy.courses)
      validate(legacy)
      return legacy
    }
  } catch {}
  return initial()
}

export const publication = location.pathname.endsWith('/admin.html') ? initial() : await readSite()
export const { site, library } = publication
export const extraCourses = Object.keys(publication.courses).filter(
  (k) => !builtins.includes(k) && !publication.courses[k].hidden,
)
export const hasLibrary = (id: string) =>
  library.resources.some((x) => x.course === id && !x.hidden) ||
  library.papers.some((x) => x.course === id && !x.hidden)
export const logo = site.logo || 'assets/uit-book.svg'
if (site.logo)
  document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute('href', logo)
if (!location.pathname.endsWith('/admin.html'))
  document.title = document.title.replace('Ôn thi UIT', site.name)
