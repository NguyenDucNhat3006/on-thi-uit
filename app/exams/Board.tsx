import { useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import { store } from '../shared/store'

const tools = {
  pen: 'Bút',
  line: 'Đường',
  arrow: 'Mũi tên',
  dash: 'Nét đứt',
  box: 'Chữ nhật',
  oval: 'Ellipse',
  label: 'Chữ',
}
type Tool = keyof typeof tools
type Path = [Exclude<Tool, 'label'>, string, number, number, ...number[]]
export type Stroke = Path | ['label', string, number, number, string]

function plot(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  const [kind, color, x, y] = stroke
  ctx.strokeStyle = ctx.fillStyle = color
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.lineWidth = 3
  ctx.beginPath()
  if (stroke[0] === 'label') {
    ctx.font = '500 25px "Be Vietnam Pro"'
    ctx.fillText(stroke[4], x, y)
    return
  }
  const points = stroke.slice(4) as number[]
  const [X, Y] = points
  if (kind === 'pen') {
    ctx.moveTo(x, y)
    if (!points.length) ctx.lineTo(x + 1, y)
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
  } else if (kind === 'box') ctx.rect(x, y, X - x, Y - y)
  else if (kind === 'oval')
    ctx.ellipse((x + X) / 2, (y + Y) / 2, Math.abs(X - x) / 2, Math.abs(Y - y) / 2, 0, 0, Math.PI * 2)
  else {
    ctx.setLineDash(kind === 'dash' ? [12, 10] : [])
    ctx.moveTo(x, y)
    ctx.lineTo(X, Y)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.beginPath()
    if (kind !== 'line') {
      const a = Math.atan2(Y - y, X - x)
      for (const off of [-0.5, 0.5]) {
        ctx.moveTo(X, Y)
        ctx.lineTo(X - 16 * Math.cos(a + off), Y - 16 * Math.sin(a + off))
      }
    }
  }
  ctx.stroke()
}

type BoardProps = {
  storageKey: string
  strokes: Stroke[]
  read: boolean
  locked: () => boolean
  children: ReactNode
  topic: string
  changed: () => void
  close: () => void
}
export function Board({
  storageKey,
  strokes,
  read,
  locked,
  children,
  topic,
  changed,
  close,
}: BoardProps) {
  const canvas = useRef<HTMLCanvasElement>(null),
    caption = useRef<HTMLInputElement>(null)
  const pointer = useRef<{ id: number; path: Path } | null>(null)
  const redo = useRef<Stroke[]>([])
  const [tool, setTool] = useState<Tool>('pen'),
    [color, setColor] = useState('#143e50')
  const [confirm, setConfirm] = useState(false),
    [status, setStatus] = useState('Vẽ bằng bút, chuột hoặc chạm. Hình tự lưu theo câu.')
  const [length, setLength] = useState(strokes.length)
  function paint() {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, 1600, 900)
    for (const stroke of strokes) plot(ctx, stroke)
    if (pointer.current) plot(ctx, pointer.current.path)
  }
  useLayoutEffect(() => {
    paint()
  }, [])
  useLayoutEffect(() => {
    if (tool === 'label') caption.current?.focus()
  }, [tool])
  function persist() {
    paint()
    try {
      store.setItem(storageKey, JSON.stringify(strokes))
      setStatus('Đã lưu trên máy')
    } catch {
      setStatus('Bộ nhớ đầy. Hình chỉ còn trong phiên này, hãy chụp lại.')
    }
    setLength(strokes.length)
    setConfirm(false)
    changed()
  }
  function update(op: 'undo' | 'redo' | 'clear') {
    if (locked()) return
    if (op === 'undo' && strokes.length) redo.current.push(strokes.pop()!)
    if (op === 'redo' && redo.current.length) strokes.push(redo.current.pop()!)
    if (op === 'clear') {
      if (!confirm) {
        setConfirm(true)
        return
      }
      redo.current = strokes.splice(0).reverse()
    }
    persist()
  }
  function point(e: PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return [
      Math.round((1600 * (e.clientX - r.x)) / r.width),
      Math.round((900 * (e.clientY - r.y)) / r.height),
    ]
  }
  function down(e: PointerEvent<HTMLCanvasElement>) {
    if (read || locked() || pointer.current || e.button !== 0) return
    const [x, y] = point(e)
    if (tool === 'label') {
      const input = caption.current!
      if (!input.value.trim()) {
        input.focus()
        return
      }
      strokes.push(['label', color, x, y, input.value.trim()])
      redo.current = []
      persist()
      input.select()
      return
    }
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const path: Path = [tool, color, x, y]
    if (tool !== 'pen') path.push(x, y)
    pointer.current = { id: e.pointerId, path }
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    if (pointer.current?.id !== e.pointerId) return
    const { path } = pointer.current,
      [x, y] = point(e)
    if (path[0] === 'pen') {
      if (Math.hypot(x - Number(path.at(-2)), y - Number(path.at(-1))) < 2) return
      path.push(x, y)
    } else {
      path[4] = x
      path[5] = y
    }
    paint()
  }
  function end(e: PointerEvent<HTMLCanvasElement>) {
    if (pointer.current?.id !== e.pointerId) return
    const { path } = pointer.current
    pointer.current = null
    if (locked()) {
      paint()
      return
    }
    strokes.push(path)
    redo.current = []
    persist()
  }
  return (
    <div className="drawing">
      <details className="remind">
        <summary>Xem lại yêu cầu · {topic}</summary>
        <div>{children}</div>
      </details>
      {!read && (
        <>
          <div className="inkbar">
            {(Object.keys(tools) as Tool[]).map((k) => (
              <button
                key={k}
                data-tool={k}
                className={k === tool ? 'sel' : ''}
                onClick={() => setTool(k)}
              >
                {tools[k]}
              </button>
            ))}
            <input
              type="color"
              id="ink"
              aria-label="Màu nét"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
            <button id="undo" title="Hoàn tác" disabled={!length} onClick={() => update('undo')}>
              ↶ Lùi
            </button>
            <button
              id="redo"
              title="Làm lại"
              disabled={!redo.current.length}
              onClick={() => update('redo')}
            >
              ↷ Tiến
            </button>
            <button id="clear" onClick={() => update('clear')}>
              {confirm ? 'Xác nhận xóa' : 'Xóa hết'}
            </button>
          </div>
          <input
            ref={caption}
            id="caption"
            hidden={tool !== 'label'}
            maxLength={80}
            placeholder="Nhập nhãn rồi chạm vị trí cần đặt…"
            aria-label="Nhãn hình"
          />
        </>
      )}
      <div className="boardarea">
        <canvas
          ref={canvas}
          id="board"
          width="1600"
          height="900"
          aria-label="Bảng vẽ sơ đồ"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        />
      </div>
      <div className="row">
        <span className="tiny" id="inkstate">
          {read ? 'Bản lưu khi nộp bài' : status}
        </span>
        <button type="button" className="btn" data-act="close" onClick={close}>
          {read ? 'Đóng' : 'Xong'}
        </button>
      </div>
    </div>
  )
}
