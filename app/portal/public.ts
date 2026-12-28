import { initial, parse, get, cacheKey, cache, validate, builtins, type Publication } from './model'
async function readSite() {
  let cached: Publication | undefined
  try {
    const item = JSON.parse(localStorage.getItem(cacheKey) || 'null')
    if (item) {
      validate(item.data)
      cached = item.data
      if (Date.now() - item.at < 300000) return item.data as Publication
    }
  } catch {}
  try {
    const data = parse(await get('publication/live'))
    cache(data)
    return data
  } catch {
    return cached || initial()
  }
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
if (site.logo) document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute('href', logo)
if (!location.pathname.endsWith('/admin.html'))
  document.title = document.title.replace('Ôn thi UIT', site.name)
