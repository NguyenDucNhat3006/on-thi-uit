import { memo, useState, useRef, type ReactNode } from 'react'
import chapters from './chapters.json'
import { store, essayKey } from '../shared/store'
const cache = new Map<string, string>()
export function readAnswer(key: string) {
  try {
    return store.getItem(key) ?? cache.get(key) ?? ''
  } catch {
    return cache.get(key) ?? ''
  }
}
function Rich({ lines }: { lines: string[] }) {
  const items: ReactNode[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!line) continue
    if (line.startsWith('|')) {
      const rows = []
      while (lines[i]?.startsWith('|')) {
        rows.push(lines[i].slice(1).split('|'))
        i++
      }
      i--
      items.push(
        <div className="scroll" key={i}>
          <table>
            <tbody>
              {rows.map((row, j) => (
                <tr key={j}>
                  {row.map((cell, k) => (
                    <td key={k}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
    } else if (line === '!tree') {
      items.push(
        <div className="tree" key={i}>
          Số giờ học ≤ 3,5?
          <br />↙ Có　　　　Không ↘<br />
          Rớt (3/3)　　　　Đậu (4/5)
        </div>,
      )
    } else if (line.startsWith('='))
      items.push(
        <p className="math" key={i}>
          {line.slice(1)}
        </p>,
      )
    else items.push(<p key={i}>{line}</p>)
  }
  return items
}
function Draft({ id, j }: { id: string; j: number }) {
  const [message, setMessage] = useState('')
  function write(value: string) {
    cache.set(id, value)
    try {
      store.setItem(id, value)
      setMessage('Đã lưu bài làm')
    } catch {
      setMessage('Chỉ lưu trong phiên đang mở')
    }
  }
  return (
    <>
      <textarea
        aria-label={'Bài làm ý ' + (j + 1)}
        placeholder="Viết bài làm của bạn tại đây hoặc làm trên giấy…"
        defaultValue={readAnswer(id)}
        onChange={(e) => write(e.currentTarget.value)}
      />
      <div className="saved">{message}</div>
    </>
  )
}
export function Sheet({
  i,
  extra = false,
  read = false,
}: {
  i: number
  extra?: boolean
  read?: boolean
}) {
  const chapter = chapters[i],
    sheet = useRef<HTMLDivElement>(null)
  function expand(open: boolean) {
    sheet.current?.querySelectorAll('details').forEach((node) => (node.open = open))
  }
  function parts(theory: boolean) {
    return (theory ? chapter.extra : chapter.qs).map(({ question, answer }, j) => {
      const id = essayKey(i, theory, j)
      return (
        <section key={id} className="paper">
          <div className="tag">{theory ? 'Tự luận mở rộng ' + (2 * i + j + 1) : 'Ý ' + (j + 1)}</div>
          <h2>{question}</h2>
          {!read && <Draft id={id} j={j} />}
          <details open={read}>
            <summary>{theory ? 'Xem cách trả lời' : 'Xem lời giải từng bước'}</summary>
            <Rich lines={answer} />
          </details>
        </section>
      )
    })
  }
  return (
    <div ref={sheet} className="sheet">
      <div className="tag">
        {`Máy học \u00a0 · \u00a0 Câu ${i + 1} / 10 \u00a0 · \u00a0 ${chapter.en}`}
      </div>
      <h1>{chapter.name}</h1>
      {extra ? (
        <p>
          Hai câu luyện thêm dựa trên nội dung câu {i + 1}. Hãy nêu kết luận, giải thích cơ chế rồi dẫn
          một ví dụ.
        </p>
      ) : (
        <section className="paper">
          <div className="tag">Đề bài · Bản dịch tiếng Việt</div>
          <Rich lines={chapter.intro} />
        </section>
      )}
      {!read && (
        <div className="row">
          <button onClick={() => expand(true)}>Mở hết lời giải câu này</button>
          <button onClick={() => expand(false)}>Ẩn lời giải</button>
        </div>
      )}
      {parts(extra)}
      {read && (
        <>
          <h3>Luyện thêm lý thuyết</h3>
          {parts(true)}
        </>
      )}
    </div>
  )
}
export const ReadAll = memo(function ReadAll({ print = false }: { print?: boolean }) {
  return chapters.map((_, i) =>
    print ? (
      <Sheet key={i} i={i} read />
    ) : (
      <div key={i} id={'c' + i}>
        <Sheet i={i} read />
      </div>
    ),
  )
})
