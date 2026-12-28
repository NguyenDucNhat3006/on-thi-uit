import { useEffect, useState, type ReactNode } from 'react'
import {
  builtins,
  genId,
  norm,
  lesson,
  type Course,
  type Publication,
  type Resource,
  type Paper,
  type Notice,
} from './model'
import { nativeEntries, type Entry } from './native'

export type Page =
  | 'overview'
  | 'courses'
  | 'papers'
  | 'materials'
  | 'questions'
  | 'notices'
  | 'users'
  | 'analytics'
  | 'settings'
export type EditProps = {
  data: Publication
  update: (fn: (d: Publication) => void) => void
  code: string
  choose: (s: string) => void
  page: Page
  go: (s: Page) => void
}
function Field({
  label,
  value,
  on,
  multi = false,
  limit = 8000,
}: {
  label: string
  value: string
  on: (s: string) => void
  multi?: boolean
  limit?: number
}) {
  return (
    <label>
      <span>{label}</span>
      {multi ? (
        <textarea
          aria-label={label}
          value={value}
          rows={3}
          onChange={(e) => on(e.target.value)}
          maxLength={limit}
        />
      ) : (
        <input aria-label={label} value={value} onChange={(e) => on(e.target.value)} maxLength={limit} />
      )}
    </label>
  )
}
function Buttons({
  apply,
  close,
  label = 'Lưu bản nháp',
}: {
  apply: () => void
  close: () => void
  label?: string
}) {
  return (
    <div className="toolsrow">
      <button className="primary" onClick={apply}>
        {label}
      </button>
      <button onClick={close}>Hủy</button>
    </div>
  )
}
function CoursePicker({ data, code, choose }: EditProps) {
  return (
    <select aria-label="Chọn môn" value={code} onChange={(e) => choose(e.target.value)}>
      {Object.entries(data.courses).map(([k, c]) => (
        <option key={k} value={k}>
          {k} · {c.name}
        </option>
      ))}
    </select>
  )
}
function Courses({ data, update, choose, go }: EditProps) {
  const [form, edit] = useState<Course & { id: string; existing: boolean }>()
  function save() {
    if (!form) return
    const { id, existing, ...c } = form
    if (!/^[A-Z][A-Z0-9_-]{1,17}$/.test(id) || !c.name.trim())
      return alert('Nhập mã 2–18 ký tự bắt đầu bằng chữ và tên môn.')
    if (!existing && Object.hasOwn(data.courses, id)) return alert('Mã môn đã tồn tại.')
    update((d) => (d.courses[id] = c))
    choose(id)
    edit(undefined)
  }
  if (form)
    return (
      <div className="box stack">
        <h2>{form.existing ? 'Chỉnh sửa môn' : 'Thêm môn học'}</h2>
        {!form.existing && (
          <Field
            label="Mã môn"
            value={form.id}
            on={(s) => edit({ ...form, id: s.toUpperCase().trim() })}
            limit={18}
          />
        )}
        <Field
          label="Tên môn học"
          value={form.name}
          on={(name) => edit({ ...form, name })}
          limit={120}
        />
        <Field
          label="Mô tả trên trang chủ"
          value={form.desc}
          on={(desc) => edit({ ...form, desc })}
          limit={160}
        />
        <div className="duo">
          <Field
            label="Thời lượng hiển thị"
            value={form.time}
            on={(time) => edit({ ...form, time })}
            limit={36}
          />
          <Field label="Từ khóa tìm kiếm" value={form.alias} on={(alias) => edit({ ...form, alias })} />
        </div>
        <Buttons apply={save} close={() => edit(undefined)} />
      </div>
    )
  return (
    <>
      <div className="toolsrow">
        <button
          className="primary"
          onClick={() => edit({ id: '', name: '', time: '', desc: '', alias: '', existing: false })}
        >
          + Thêm môn học
        </button>
      </div>
      <div className="box">
        {Object.entries(data.courses).map(([k, c]) => (
          <div className="item" key={k}>
            <b className="tag">{k}</b>
            <div className="grow">
              <b>{c.name}</b>
              <small>{c.hidden ? 'Đang ẩn' : c.desc || 'Đang hiển thị'}</small>
            </div>
            <button
              onClick={() => {
                choose(k)
                go('papers')
              }}
            >
              Đề thi
            </button>
            <button onClick={() => edit({ ...c, id: k, existing: true })}>Sửa</button>
            <button
              onClick={() =>
                update((d) => {
                  d.courses[k].hidden = !c.hidden
                })
              }
            >
              {c.hidden ? 'Hiện' : 'Ẩn'}
            </button>
          </div>
        ))}
      </div>
      <p>Ẩn môn sẽ gỡ môn khỏi danh sách. Tiến độ đã lưu được giữ lại.</p>
    </>
  )
}
function Native(props: EditProps) {
  const { code, data, update } = props
  const [entries, set] = useState<Entry[]>([]),
    [query, search] = useState(''),
    [group, filter] = useState(''),
    [max, more] = useState(24)
  const [form, edit] = useState<{ entry: Entry; v: string[] }>()
  const [error, warn] = useState(false)
  useEffect(() => {
    let live = true
    nativeEntries(code)
      .then((items) => {
        if (live) set(items)
      })
      .catch(() => warn(true))
    return () => {
      live = false
    }
  }, [code])
  const edits = data.library.edits
  const filtered = entries.filter(
    (e) =>
      (!group || group === e.group) &&
      norm([e.key, edits[e.key]?.[0] || e.title].join(' ')).includes(norm(query)),
  )
  if (form) {
    const { entry, v } = form
    return (
      <div className="box stack">
        <small>
          {code} · {entry.group} · {entry.key}
        </small>
        <h2>Sửa nội dung gốc</h2>
        {entry.fields.map((label, i) => (
          <Field
            key={i}
            label={label}
            value={v[i]}
            multi={v[i].length > 88 || i === 0}
            on={(text) => edit({ entry, v: v.map((s, j) => (i === j ? text : s)) })}
          />
        ))}
        <Buttons
          close={() => edit(undefined)}
          apply={() => {
            if (v.some((x, i) => entry.values[i]?.trim() && !x.trim()))
              return alert('Không bỏ trống trường đang có nội dung.')
            if (entry.fields.some((label, i) => label.includes('1 đúng') && !['0', '1'].includes(v[i])))
              return alert('Chọn 1 hoặc 0.')
            update((d) => {
              d.library.edits[entry.key] = v
            })
            edit(undefined)
          }}
        />
        {edits[entry.key] && (
          <button
            onClick={() => {
              if (confirm('Khôi phục nội dung đi kèm website?')) {
                update((d) => {
                  delete d.library.edits[entry.key]
                })
                edit(undefined)
              }
            }}
          >
            Khôi phục bản gốc
          </button>
        )}
      </div>
    )
  }
  return (
    <>
      <div className="toolsrow">
        <CoursePicker {...props} />
        <button onClick={() => props.go('papers')}>Thêm câu vào đề mới</button>
      </div>
      {!builtins.includes(code) ? (
        <div className="box">Môn mới quản lý câu hỏi trong mục Đề thi.</div>
      ) : (
        <div className="box stack">
          <div className="toolsrow">
            <input
              className="grow"
              type="search"
              aria-label="Tìm câu hỏi"
              placeholder="Tìm câu hỏi hoặc mã…"
              value={query}
              onChange={(e) => {
                search(e.target.value)
                more(24)
              }}
            />
            <select
              aria-label="Loại nội dung"
              value={group}
              onChange={(e) => {
                filter(e.target.value)
                more(24)
              }}
            >
              <option value="">Tất cả loại</option>
              {[...new Set(entries.map((x) => x.group))].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <small>
            {error
              ? 'Chưa tải được dữ liệu. Hãy tải lại trang.'
              : filtered.length + ' nội dung · Giữ nguyên mã câu để bảo toàn tiến độ.'}
          </small>
          <div>
            {filtered.slice(0, max).map((e) => (
              <div key={e.key} className="item">
                <div className="grow">
                  <small>
                    {e.group} · {e.key} {edits[e.key] ? '· Đã sửa' : ''}
                  </small>
                  <b>{edits[e.key]?.[0] || e.title}</b>
                </div>
                <button onClick={() => edit({ entry: e, v: [...(edits[e.key] || e.values)] })}>
                  Sửa
                </button>
              </div>
            ))}
          </div>
          {filtered.length > max && <button onClick={() => more(max + 30)}>Xem thêm</button>}
        </div>
      )}
    </>
  )
}
type Item = Paper | Resource | Notice
const freshQuestion = () => ({
  id: genId(),
  prompt: '',
  options: ['', '', '', ''],
  answer: 0,
  explain: '',
})
function Collection(props: EditProps) {
  const { page, data, code, update } = props
  const [item, set] = useState<Item>()
  const notice = page === 'notices',
    paper = page === 'papers'
  const kind = notice ? 'thông báo' : paper ? 'đề thi' : 'học liệu'
  function collection(d: Publication): Item[] {
    return notice ? d.site.notices : paper ? d.library.papers : d.library.resources
  }
  const rows = collection(data).filter((x) => !('course' in x) || x.course === code)
  function create() {
    const id = genId(),
      title = ''
    set(
      notice
        ? { id, title, body: '', visible: true }
        : paper
          ? { id, title, course: code, minutes: 60, revision: 1, questions: [freshQuestion()] }
          : { id, title, course: code, kind: 'note', body: '', url: '' },
    )
  }
  if (!item)
    return (
      <>
        <div className="toolsrow">
          {!notice && <CoursePicker {...props} />}
          <button className="primary" onClick={create}>
            + Thêm {kind}
          </button>
        </div>
        {!notice && builtins.includes(code) && (
          <div className="soft">
            Mục này dành cho {kind} bổ sung.{' '}
            <button onClick={() => props.go('questions')}>Sửa nội dung gốc →</button>
          </div>
        )}
        <div className="box">
          {rows.length === 0 ? (
            <div className="empty">
              <h3>
                Chưa có {kind} {notice ? '' : 'bổ sung'}
              </h3>
              <p>
                {notice
                  ? 'Thông báo đã xuất bản xuất hiện trên trang chủ và các môn.'
                  : 'Nội dung đã xuất bản sẽ xuất hiện trong thư viện của môn.'}
              </p>
            </div>
          ) : (
            rows.map((x) => {
              const visible = 'visible' in x ? x.visible : !x.hidden
              return (
                <div className="item" key={x.id}>
                  <div className="grow">
                    <b>{x.title}</b>
                    <small>
                      {visible ? 'Hiển thị' : 'Đang ẩn'}
                      {'questions' in x
                        ? ' · ' + x.questions.length + ' câu · ' + x.minutes + ' phút'
                        : 'kind' in x
                          ? ' · ' + { note: 'Bài đọc', card: 'Thẻ nhớ', pdf: 'Tài liệu' }[x.kind]
                          : ''}
                    </small>
                  </div>
                  {'course' in x && visible && (
                    <a className="act" href={lesson(code, x.id)} target="_blank" rel="noopener">
                      Mở
                    </a>
                  )}
                  <button onClick={() => set(structuredClone(x))}>Sửa</button>
                  <button
                    onClick={() =>
                      update((d) => {
                        const target = collection(d).find((t) => t.id === x.id)!
                        if ('visible' in target) target.visible = !visible
                        else target.hidden = visible
                      })
                    }
                  >
                    {visible ? 'Ẩn' : 'Hiện'}
                  </button>
                  <button
                    className="danger"
                    onClick={() => {
                      if (
                        confirm(
                          'Gỡ “' +
                            x.title +
                            '” khỏi bản nháp? Sau khi xuất bản, liên kết sẽ ngừng hoạt động.',
                        )
                      )
                        update((d) => {
                          const a = collection(d)
                          a.splice(
                            a.findIndex((t) => t.id === x.id),
                            1,
                          )
                        })
                    }}
                  >
                    Xóa
                  </button>
                </div>
              )
            })
          )}
        </div>
      </>
    )
  const old = rows.find((x) => x.id === item.id)
  function save() {
    if (!item?.title.trim()) return alert('Cần tiêu đề.')
    if (
      'questions' in item &&
      (!item.questions.length ||
        item.questions.some(
          (q) => !q.prompt.trim() || !q.explain.trim() || q.options.some((s) => !s.trim()),
        ))
    )
      return alert('Điền đủ câu hỏi, phương án và lời giải.')
    if ('kind' in item && item.kind !== 'pdf' && !item.body.trim()) return alert('Cần nội dung.')
    if ('kind' in item && item.kind === 'pdf' && !item.url.startsWith('https://'))
      return alert('Thêm liên kết HTTPS.')
    if (
      old &&
      'questions' in old &&
      'questions' in item &&
      JSON.stringify([item.minutes, item.questions]) !== JSON.stringify([old.minutes, old.questions])
    ) {
      if (
        !confirm(
          'Nội dung đề đã thay đổi. Bản mới sẽ bắt đầu lượt làm riêng. Lịch sử bài đã nộp vẫn được lưu. Tiếp tục?',
        )
      )
        return
      item.revision = old.revision + 1
    }
    update((d) => {
      const a = collection(d),
        i = a.findIndex((t) => t.id === item.id)
      if (i >= 0) a[i] = item
      else a.unshift(item)
    })
    set(undefined)
  }
  return (
    <div className="box stack">
      <h2>
        {old ? 'Sửa' : 'Thêm'} {kind}
        {!notice && ' · ' + code}
      </h2>
      {'kind' in item && (
        <label>
          Loại học liệu
          <select
            value={item.kind}
            onChange={(e) => set({ ...item, kind: e.target.value as Resource['kind'] })}
          >
            <option value="note">Bài đọc</option>
            <option value="card">Thẻ nhớ</option>
            <option value="pdf">PDF, slide hoặc liên kết</option>
          </select>
        </label>
      )}
      <Field
        label={'kind' in item && item.kind === 'card' ? 'Mặt trước' : 'Tiêu đề'}
        value={item.title}
        on={(title) => set({ ...item, title })}
        limit={240}
      />
      {'body' in item && (
        <Field
          label={'kind' in item && item.kind === 'card' ? 'Mặt sau' : 'Nội dung'}
          multi
          value={item.body}
          on={(body) => set({ ...item, body })}
          limit={notice ? 1600 : 32000}
        />
      )}
      {'kind' in item && (
        <Field label="Liên kết HTTPS" value={item.url} on={(url) => set({ ...item, url: url.trim() })} />
      )}
      {'questions' in item && (
        <>
          <label>
            Thời gian làm bài (phút, 0 nếu không giới hạn)
            <input
              type="number"
              value={item.minutes}
              min={0}
              max={360}
              onChange={(e) => set({ ...item, minutes: +e.target.value })}
            />
          </label>
          {old && (
            <p>Đổi câu hỏi hoặc thời lượng sẽ tạo phiên bản đề mới. Bài cũ vẫn giữ phiên bản riêng.</p>
          )}
          {item.questions.map((q, i) => {
            const change = (v: Partial<typeof q>) =>
              set({ ...item, questions: item.questions.map((x, j) => (i === j ? { ...x, ...v } : x)) })
            return (
              <section className="outline stack" key={q.id}>
                <div className="toolsrow">
                  <b className="grow">Câu {i + 1}</b>
                  <select
                    aria-label="Dạng câu hỏi"
                    value={q.options.length ? 'quiz' : 'essay'}
                    onChange={(e) =>
                      change({ options: e.target.value === 'quiz' ? ['', '', '', ''] : [], answer: 0 })
                    }
                  >
                    <option value="quiz">Trắc nghiệm</option>
                    <option value="essay">Tự luận</option>
                  </select>
                  <button
                    className="danger"
                    disabled={item.questions.length === 1}
                    onClick={() => set({ ...item, questions: item.questions.filter((x) => x !== q) })}
                  >
                    Gỡ câu
                  </button>
                </div>
                <Field label="Câu hỏi" value={q.prompt} on={(prompt) => change({ prompt })} multi />
                {q.options.length > 0 && (
                  <>
                    <div className="duo">
                      {q.options.map((o, j) => (
                        <Field
                          key={j}
                          label={'Phương án ' + 'ABCD'[j]}
                          value={o}
                          on={(text) =>
                            change({ options: q.options.map((x, n) => (j === n ? text : x)) })
                          }
                        />
                      ))}
                    </div>
                    <label>
                      Đáp án đúng
                      <select value={q.answer} onChange={(e) => change({ answer: +e.target.value })}>
                        {q.options.map((_, j) => (
                          <option key={j} value={j}>
                            {'ABCD'[j]}
                          </option>
                        ))}
                      </select>
                    </label>
                  </>
                )}
                <Field
                  label={q.options.length ? 'Giải thích' : 'Gợi ý trả lời'}
                  multi
                  value={q.explain}
                  on={(explain) => change({ explain })}
                />
              </section>
            )
          })}
          <button onClick={() => set({ ...item, questions: [...item.questions, freshQuestion()] })}>
            + Thêm câu hỏi
          </button>
        </>
      )}
      <Buttons apply={save} close={() => set(undefined)} />
    </div>
  )
}
function Settings({ data: { site }, update }: EditProps) {
  const fields = [
    ['name', 'Tên website'],
    ['title', 'Tiêu đề banner'],
    ['term', 'Học kỳ'],
    ['author', 'Tên tác giả'],
    ['message', 'Lời nhắn khi bảo trì'],
    ['facebook', 'Facebook'],
    ['github', 'GitHub'],
    ['instagram', 'Instagram'],
  ] as const
  async function upload(file?: File) {
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 50000)
      return alert('Chọn ảnh PNG, WebP hoặc JPEG tối đa 50 KB.')
    const reader = new FileReader()
    reader.onload = () =>
      update((d) => {
        d.site.logo = String(reader.result)
      })
    reader.readAsDataURL(file)
  }
  return (
    <div className="box stack">
      <h2>Nhận diện và trang chủ</h2>
      <div className="toolsrow">
        <img src={site.logo || 'assets/uit-book.svg'} width={52} height={52} alt="Logo" />
        <label className="grow">
          Logo · PNG, WebP hoặc JPEG đến 50 KB
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => upload(e.target.files?.[0])}
          />
        </label>
        <button
          onClick={() =>
            update((d) => {
              d.site.logo = ''
            })
          }
        >
          Logo mặc định
        </button>
      </div>
      {fields.map(([key, label]) => (
        <Field
          key={key}
          label={label}
          value={site[key] || ''}
          limit={['name', 'author', 'term', 'title'].includes(key) ? 64 : 400}
          on={(s) =>
            update((d) => {
              d.site[key] = s
            })
          }
        />
      ))}
      <small>
        Điền liên kết HTTPS để thay trang cá nhân ở chân trang. Để trống để dùng liên kết gốc. Nút tặng
        sao luôn dẫn tới kho mã của website.
      </small>
      <label className="check">
        <input
          type="checkbox"
          checked={site.maintenance}
          onChange={(e) =>
            update((d) => {
              d.site.maintenance = e.target.checked
            })
          }
        />{' '}
        Bật chế độ bảo trì
      </label>
      <small>
        Thông báo bảo trì che giao diện học ở lần mở tiếp theo. Các đề đang chạy vẫn tính giờ. Trang quản
        trị vẫn mở được.
      </small>
    </div>
  )
}
export function Editor(props: EditProps): ReactNode {
  switch (props.page) {
    case 'courses':
      return <Courses {...props} />
    case 'questions':
      return <Native {...props} />
    case 'settings':
      return <Settings {...props} />
    default:
      return <Collection {...props} />
  }
}
