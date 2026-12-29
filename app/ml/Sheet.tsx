import { memo, useState, useRef, type ReactNode } from 'react'
import chapters from './chapters.json'
import original from './original.json'
import { Formulas } from './Formulas'
import { illustrations } from './Illustrations'
import { store, essayKey } from '../shared/store'
export const wordFile = { href: 'assets/cs114/de-on-tap.docx', download: 'CS114 - Đề ôn tập.docx' }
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
  let step = 0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!line) continue
    const Illustration = illustrations.get(line)
    if (Illustration) items.push(<Illustration key={i} />)
    else if (line.startsWith('# ')) {
      step++
      items.push(
        <h3 className="ml-step" key={i}>
          <span>Bước {step}</span>
          {line.slice(2)}
        </h3>,
      )
    } else if (line.startsWith('→ ')) {
      items.push(
        <p className="ml-result" key={i}>
          <strong>Kết quả</strong> {line.slice(2)}
        </p>,
      )
    } else if (line.startsWith('|')) {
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
                    <td key={k} role={j === 0 ? 'columnheader' : k === 0 ? 'rowheader' : undefined}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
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
type Language = { english: boolean; setEnglish?: (english: boolean) => void }
export function Sheet({
  i,
  extra = false,
  read = false,
  english,
  setEnglish,
}: Language & {
  i: number
  extra?: boolean
  read?: boolean
}) {
  const chapter = chapters[i],
    source = original[i],
    sheet = useRef<HTMLDivElement>(null)
  function expand(open: boolean) {
    sheet.current?.querySelectorAll('details').forEach((node) => (node.open = open))
  }
  function parts(theory: boolean) {
    return (theory ? chapter.extra : chapter.qs).map(({ question, answer }, j) => {
      const id = essayKey(i, theory, j)
      return (
        <section key={id} className="paper">
          <div className="tag">
            {theory ? 'Tự luận mở rộng ' + (2 * i + j + 1) : 'Ý ' + (j + 1)}
          </div>
          <h2 lang={!theory && english ? 'en' : 'vi'}>
            {!theory && english ? source.questions[j] : question}
          </h2>
          {!read && <Draft id={id} j={j} />}
          <details open={read} className="ml-solution">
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
          Hai câu luyện thêm dựa trên nội dung câu {i + 1}. Hãy nêu kết luận, giải thích cơ chế rồi
          dẫn một ví dụ.
        </p>
      ) : (
        <section className="paper ml-problem">
          <div className="ml-heading">
            <div className="tag">{english ? 'Đề bài gốc' : 'Đề bài'}</div>
            {setEnglish && (
              <div className="ml-language" role="group" aria-label="Ngôn ngữ đề bài">
                <button aria-pressed={!english} onClick={() => setEnglish(false)}>
                  Tiếng Việt
                </button>
                <button aria-pressed={english} onClick={() => setEnglish(true)} lang="en">
                  English
                </button>
              </div>
            )}
          </div>
          <div lang={english ? 'en' : 'vi'}>
            <Rich lines={english ? source.intro : chapter.intro} />
            <Formulas index={i} english={english} />
          </div>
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
export const ReadAll = memo(function ReadAll({
  print = false,
  english,
  setEnglish,
}: Language & { print?: boolean }) {
  return chapters.map((_, i) =>
    print ? (
      <Sheet key={i} i={i} read english={english} />
    ) : (
      <div key={i} id={'c' + i}>
        <Sheet i={i} read english={english} setEnglish={setEnglish} />
      </div>
    ),
  )
})
