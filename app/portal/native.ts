import type marketing from '../content/ec204.json'
import type crm from '../content/ec213.json'
import type law from '../content/ec229.json'
import type erp from '../content/is336.json'
import type design from '../content/ec312.json'
import type ml from '../ml/chapters.json'

export type Entry = {
  key: string
  group: string
  title: string
  fields: string[]
  values: string[]
  set: (v: string[]) => void
}
type Data = {
  EC204: typeof marketing
  EC213: typeof crm
  EC229: typeof law
  IS336: typeof erp
  EC312: typeof design
  CS114: typeof ml
}
const mc = [
  'Câu hỏi',
  'Phương án đúng',
  'Phương án nhiễu 1',
  'Phương án nhiễu 2',
  'Phương án nhiễu 3',
  'Giải thích',
]
const card = ['Mặt trước', 'Mặt sau']
const steps = (n: number) => Array.from({ length: n }, (_, i) => 'Ý ' + (i + 1))
export function entries<K extends keyof Data>(code: K, source: Data[K], edits?: Record<string, string[]>) {
  const items: Entry[] = []
  function add(id: string, group: string, fields: string[], values: string[], set: Entry['set']) {
    const key = code + '.' + id
    if (edits) {
      const v = edits[key]
      if (v && v.length === values.length && v.every((x) => typeof x === 'string')) set(v)
    } else items.push({ key, group, title: values[0], fields, values: [...values], set })
  }
  if (code === 'EC204') {
    const d = source as Data['EC204']
    d.topics.forEach((row, i) =>
      add(
        'topic.' + i,
        'Chủ đề',
        ['Chủ đề', 'Từ khóa', 'Bước 1', 'Bước 2', 'Bước 3', 'Ví dụ'],
        row,
        (v) => (d.topics[i] = v),
      ),
    )
    d.brands.forEach((row, i) =>
      add(
        'brand.' + i,
        'Tình huống',
        ['Thương hiệu', 'Lĩnh vực', 'Ứng dụng', 'Đề bài', 'Phân tích', 'Cách làm', 'Đo lường'],
        row,
        (v) => (d.brands[i] = v),
      ),
    )
    d.bank.forEach((row, i) => add('bank.' + i, 'Tự kiểm tra', mc, row, (v) => (d.bank[i] = v)))
  }
  if (code === 'EC213') {
    const d = source as Data['EC213']
    d.bank.forEach((q, i) =>
      add(
        'bank.' + i,
        i < 180 ? 'Trắc nghiệm' : 'Tự luận',
        i < 180 ? mc : ['Câu hỏi', ...steps(q.length - 2)],
        q.slice(1),
        (v) => q.splice(1, q.length - 1, ...v),
      ),
    )
    d.cards.forEach((q, i) =>
      add('card.' + i, 'Thẻ nhớ', card, q.slice(1).map(String), (v) => q.splice(1, 2, ...v)),
    )
    d.codes.forEach((t, i) => add('paper.' + i, 'Tên đề', ['Tên đề'], [t], (v) => (d.codes[i] = v[0])))
    d.formulas.forEach((q, i) =>
      add('formula.' + i, 'Công thức', ['Tiêu đề', 'Nội dung'], q, (v) => (d.formulas[i] = v)),
    )
    d.sets.forEach((set, i) => {
      const rows = set.slice(1) as string[][]
      add(
        'pair.' + i,
        'Ghép thuật ngữ',
        ['Tên bộ', ...rows.flatMap((_, j) => ['Thuật ngữ ' + (j + 1), 'Ý nghĩa'])],
        [String(set[0]), ...rows.flat()],
        (v) => {
          set[0] = v[0]
          rows.forEach((row, j) => {
            ;[row[0], row[1]] = v.slice(1 + j * 2, 3 + j * 2)
          })
        },
      )
    })
    d.cases.forEach((item, i) => {
      const [name, body, rows] = item as [string, string, [string, boolean, string][]]
      add(
        'case.' + i,
        'Tình huống',
        [
          'Tiêu đề',
          'Tình huống',
          ...rows.flatMap((_, j) => ['Nhận định ' + (j + 1), 'Đáp án (1 đúng, 0 sai)', 'Giải thích']),
        ],
        [name, body, ...rows.flatMap(([text, ok, why]) => [text, ok ? '1' : '0', why])],
        (v) => {
          item[0] = v[0]
          item[1] = v[1]
          rows.forEach((row, j) => {
            row[0] = v[2 + j * 3]
            row[1] = v[3 + j * 3] === '1'
            row[2] = v[4 + j * 3]
          })
        },
      )
    })
    d.tables.forEach((table, i) =>
      add(
        'table.' + i,
        'Bảng tự luận',
        table.flatMap((row, r) => row.map((_, c) => 'Hàng ' + (r + 1) + ' · Cột ' + (c + 1))),
        table.flat(),
        (v) => {
          let n = 0
          d.tables[i] = table.map((row) => row.map(() => v[n++]))
        },
      ),
    )
  }
  if (code === 'IS336') {
    const d = (source as Data['IS336']).D
    d.q.forEach((q, i) =>
      add('bank.' + i, 'Trắc nghiệm', mc, q.slice(1).map(String), (v) => q.splice(1, 6, ...v)),
    )
    d.seq.forEach((q, i) =>
      add(
        'sequence.' + i,
        'Sắp xếp quy trình',
        ['Tên quy trình', ...steps(q.length - 1)],
        q,
        (v) => (d.seq[i] = v),
      ),
    )
    d.term.forEach((q, i) =>
      add('card.' + i, 'Thẻ nhớ', card, q.slice(1).map(String), (v) => q.splice(1, 2, ...v)),
    )
    d.e.forEach((q, i) =>
      add(
        'essay.' + i,
        'Tự luận',
        ['Câu hỏi', 'Gợi ý', 'Tóm tắt', ...steps(d.models[i].length - 1)],
        [...q, ...d.models[i]],
        (v) => {
          d.e[i] = v.slice(0, 2)
          d.models[i] = v.slice(2)
        },
      ),
    )
    d.cases.forEach((q, i) =>
      add(
        'case.' + i,
        'Tình huống',
        ['Tên bài', 'Bối cảnh', 'Đề bài', ...steps(q.length - 3)],
        q,
        (v) => (d.cases[i] = v),
      ),
    )
  }
  if (code === 'EC229') {
    const d = (source as Data['EC229']).data
    d.notes.forEach((q, i) =>
      add(
        'bank.' + i,
        'Chủ đề và hỏi nhanh',
        [
          'Chủ đề',
          'Lời giải',
          'Ví dụ',
          'Căn cứ',
          'Câu hỏi',
          ...(q.opts.length === 1 ? ['Đáp án (1 đúng, 0 sai)'] : mc.slice(1, 5)),
        ],
        [q.t, q.a, q.ex, q.r, q.q, ...q.opts],
        (v) => {
          if (q.opts.length === 1 && !['0', '1'].includes(v[5])) return
          ;[q.t, q.a, q.ex, q.r, q.q] = v
          q.opts = v.slice(5)
        },
      ),
    )
    d.tests.forEach((t, i) => {
      add('paper.' + i, 'Tên đề', ['Tên đề'], [t.t], (v) => (t.t = v[0]))
      t.cases.forEach((c, j) =>
        add(
          'case.' + (i * 3 + j),
          'Tình huống',
          ['Tiêu đề', 'Tình huống', 'Nguồn', ...c.a.flatMap((_, n) => ['Ý ' + (n + 1), 'Đáp án', 'Căn cứ'])],
          [c.t, c.p, c.src, ...c.a.flat()],
          (v) => {
            ;[c.t, c.p, c.src] = v
            c.a = c.a.map((_, n) => v.slice(3 + n * 3, 6 + n * 3))
          },
        ),
      )
    })
  }
  if (code === 'EC312') {
    const d = source as Data['EC312']
    d.cases.forEach((c, i) =>
      add(
        'paper.' + i,
        'Đề thi',
        ['Tiêu đề', 'Bối cảnh', 'English', 'Kịch bản'],
        [c.title, c.story, c.english, c.desc],
        (v) => {
          ;[c.title, c.story, c.english, c.desc] = v
        },
      ),
    )
    d.hints.forEach((h, i) =>
      h.tips.forEach((tips, j) =>
        add(
          'hint.' + i + '-' + j,
          'Gợi ý đề ' + (i + 1),
          tips.map((_, k) => 'Gợi ý ' + (k + 1)),
          tips,
          (v) => (h.tips[j] = v),
        ),
      ),
    )
    d.questions.forEach((q, i) => {
      if (q.q)
        add(
          'bank.' + i,
          'Bài luyện',
          ['Tiêu đề', 'Câu hỏi', ...steps(q.a?.length || 0)],
          [q.topic, q.q, ...(q.a || [])],
          (v) => {
            q.topic = v[0]
            q.q = v[1]
            if (q.a) q.a = v.slice(2)
          },
        )
    })
  }
  if (code === 'CS114') {
    const chapters = source as Data['CS114']
    chapters.forEach((c, i) => {
      add(
        'paper.' + i,
        'Đề gốc',
        ['Tên đề', 'Tên tiếng Anh', 'Đề bài'],
        [c.name, c.en, c.intro.join('\n')],
        (v) => {
          ;[c.name, c.en] = v
          c.intro = v[2].split('\n')
        },
      )
      ;[c.qs, c.extra].forEach((a, j) =>
        a.forEach((q, k) =>
          add(
            'essay.' + [i, j, k].join('-'),
            j ? 'Lý thuyết' : 'Tự luận',
            ['Câu hỏi', 'Lời giải'],
            [q.question, q.answer.join('\n')],
            (v) => {
              q.question = v[0]
              q.answer = v[1].split('\n')
            },
          ),
        ),
      )
    })
  }
  return items
}
export async function nativeEntries(code: string) {
  switch (code) {
    case 'EC204':
      return entries('EC204', (await import('../content/ec204.json')).default)
    case 'EC213':
      return entries('EC213', (await import('../content/ec213.json')).default)
    case 'EC229':
      return entries('EC229', (await import('../content/ec229.json')).default)
    case 'IS336':
      return entries('IS336', (await import('../content/is336.json')).default)
    case 'EC312':
      return entries('EC312', (await import('../content/ec312.json')).default)
    case 'CS114':
      return entries('CS114', (await import('../ml/chapters.json')).default)
    default:
      return []
  }
}
