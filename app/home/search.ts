import catalogData from './catalog.json'
import crmData from './crm.json'
import { type CourseId, courses, ids as keys } from '../shared/store'
const catalog = catalogData as {
  EC229: {
    chapters: string[]
    notes: [string, number, number][]
    cases: [string, number, number][]
    tests: string[]
  }
  IS336: {
    names: string[]
    topics: string[]
    cases: string[]
    essays: string[]
    items: [string, number][]
  }
  EC312: { cases: [string, string][]; questions: [string, string, string, string][] }
  CS114: [string, string, number, number][]
}
const crm = crmData as {
  topics: string[]
  cards: string[]
  papers: string[]
  questions: [number, string][]
}
export type Result = {
  id: CourseId
  title: string
  type: string
  path: string
  marker: string
  search: string
}
const norm = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replace(/[^\da-z]+/g, ' ')
    .trim()
export const index: Result[] = []
function add(id: CourseId, title: string, type: string, path: string, marker = '', other = '') {
  index.push({ id, title, type, path, marker, search: norm([id, title, type, other].join(' ')) })
}
for (const id of keys) add(id, courses[id].name, 'Mở môn học', '', '', courses[id].alias)
const law = catalog.EC229,
  erp = catalog.IS336,
  ml = catalog.CS114,
  design = catalog.EC312
law.chapters.forEach((name, i) => {
  if (i) add('EC229', name, 'Chương ' + i, 'study/' + i)
})
for (const [route, name] of [
  ['practice', 'Luyện tập'],
  ['tax', 'Thuế trong thương mại điện tử'],
  ['math', 'Bài tính thuế'],
  ['exams', 'Thi thử 60 phút'],
  ['sources', 'Tra cứu văn bản pháp luật'],
])
  add('EC229', name, 'Pháp luật', route)
erp.names.forEach((name, i) => {
  if (i) add('IS336', name, 'ERP', 'page/' + i)
})
;['Ba quy trình', 'Kế toán ABC', 'Bản đồ kiến thức', 'Thẻ nhớ'].forEach((t, i) =>
  add('IS336', t, 'Sổ tay ERP', 'book/' + i),
)
erp.topics.forEach((t, i) => add('IS336', t, 'Luyện trắc nghiệm ERP', 'topic/' + i))
ml.forEach(([t, en], i) =>
  add('CS114', t, 'Câu ' + (i + 1) + ' · ' + en, '0/' + i, String(i), 'Máy học'),
)
add('CS114', 'Luyện lý thuyết', '20 câu tự luận', '1/0')
add('CS114', 'Đọc toàn bộ lời giải', 'Máy học', '2/0')
add('EC312', 'Sổ tay 4 mặt A4', 'Thiết kế hệ thống TMĐT', 'aid')
add('EC312', 'Luyện theo dạng', 'Thiết kế hệ thống TMĐT', 'learn')
design.cases.forEach(([t, desc], i) =>
  add('EC312', t, 'Đề ' + (i + 1) + ' · ' + desc, 'paper/' + i, 'e' + i),
)
law.tests.forEach((t, i) => add('EC229', t, 'Đề thi thử ' + (i + 1), 'exam/' + i))
law.notes.forEach(([t, c, i]) =>
  add('EC229', t, 'Chương ' + c + ' · ' + law.chapters[c], 'study/' + c + '/' + i, 'n' + i),
)
law.cases.forEach(([t, n, i]) => add('EC229', t, 'Tình huống · Đề ' + (n + 1), 'case/' + i, 'c' + i))
erp.cases.forEach((t, i) => add('IS336', t, 'Tình huống ERP', 'case/' + i))
erp.essays.forEach((t, i) => add('IS336', t, 'Tự luận ERP', 'essay/' + i))
erp.items.forEach(([t, c], i) =>
  add('IS336', t, 'Trắc nghiệm ERP · ' + erp.topics[c], 'q/' + i, String(i)),
)
design.questions.forEach(([t, id, type, ref]) => add('EC312', t, type + ' · ' + ref, 'study/' + id, id))
const addCrm = (title: string, type: string, path: string, marker = '') =>
  add('EC213', title, type, path, marker, 'CRM')
crm.topics.forEach((t, i) =>
  addCrm(t, i === 14 ? 'Chuyên đề SRM' : 'Chương ' + (i + 1), 'topic/' + (i + 1)),
)
crm.papers.forEach((t, i) => addCrm(t, 'Đề thi thử CRM ' + (i + 1), 'exam/' + i))
addCrm('Sổ tay công thức', 'CRM', 'formulas')
addCrm('Ghép thuật ngữ', 'CRM', 'pairs/0')
addCrm('Tình huống đúng / sai', 'CRM', 'situations/0')
addCrm('Lịch sử làm bài', 'CRM', 'history')
addCrm('Thẻ ghi nhớ', 'Flashcard CRM', 'flash')
crm.cards.forEach((t, i) => addCrm(t, 'Thẻ ghi nhớ CRM', 'card/' + i))
crm.questions.forEach(([c, t], i) =>
  addCrm(t, (i < 210 ? 'Trắc nghiệm' : 'Tự luận') + ' · ' + crm.topics[c - 1], 'q/' + i, String(i)),
)

export { ml }
export function search(query: string) {
  const terms = norm(query).split(' ').filter(Boolean)
  return terms.length ? index.filter((t) => terms.every((x) => t.search.includes(x))) : []
}
