import content from '../content/ec204.json'
import { entries } from '../portal/native'
import { library } from '../portal/public'

entries('EC204', content, library.edits)
export const { topics, brands, bank } = content
export const studyKey = 'ec204.final.v1'
export type Learning = {
  saved: Record<string, boolean>
  known: Record<string, boolean>
  answers: Record<string, number>
  draft: Record<string, string>
}
export function activities() {
  return [
    ...topics.map(([title, tags], i) => ({ title, tags, section: 'Chủ đề', path: 'topic/' + i })),
    ...brands.map(([title, industry, tags], i) => ({
      title,
      tags: industry + ' · ' + tags,
      section: 'Tình huống',
      path: 'brand/' + i,
    })),
  ]
}
