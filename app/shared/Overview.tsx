import { useState, useRef, type CSSProperties, type ReactNode } from 'react'
import { Icon, colors, type SymbolName } from './icons'
import { Link, type Action } from './Panels'
export type Row = {
  title: string
  kind: 'new' | 'active' | 'done'
  status: string
  label: string
  meta: [SymbolName, string][]
  action: Action
  style?: string
  extra?: ReactNode
}
export type Choice = [string, string]
export type CoverAction = [string, SymbolName, Action]
export function Cover({
  code,
  name,
  title,
  subtitle,
  actions,
  art,
}: {
  code: string
  name: string
  title: string
  subtitle: string
  actions: CoverAction[]
  art: ReactNode
}) {
  return (
    <section className="u-cover">
      <div className="u-art">{art}</div>
      <div className="u-brow">
        <strong>{code}</strong>
        <span>{name}</span>
      </div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="u-actions">
        {actions.map(([label, symbol, action], i) => (
          <Link key={label} action={action} className={i ? 'u-btn' : 'u-btn primary'}>
            <Icon name={symbol} />
            {label}
          </Link>
        ))}
      </div>
    </section>
  )
}
export function FileIcon({ i, crm = false }: { i: number; crm?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={crm ? 'file' : 'u-file'}
      style={{ [crm ? '--t' : '--uc']: colors[i % colors.length] } as CSSProperties}
    >
      <svg viewBox="0 0 40 44">
        <path d="M7 7Q7 3 11 3H25L34 12V37Q34 41 30 41H11Q7 41 7 37Z" fill="currentColor" />
        <path d="M24 3V10Q24 13 27 13H34Z" fill="white" opacity=".62" />
        <path
          d="M14 20h13m-13 6h13m-13 6h8"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="2.4"
        />
      </svg>
    </span>
  )
}
export function Entry({ row, i, hidden }: { row: Row; i: number; hidden: boolean }) {
  return (
    <div className="u-entry" data-state={row.kind} hidden={hidden}>
      <Link action={row.action} className={'u-open ' + (row.style || '')}>
        <FileIcon i={i} />
        <span className="u-content">
          <span className="u-name">
            <strong>{row.title}</strong>
            <span className="u-status">{row.status}</span>
          </span>
          <span className="u-meta">
            {row.meta.map(([symbol, text]) => (
              <span key={symbol}>
                <Icon name={symbol} />
                {text}
              </span>
            ))}
          </span>
        </span>
        <span className="u-start">
          {row.label}
          <Icon name="go" />
        </span>
      </Link>
      {row.extra}
    </div>
  )
}
type ListProps = {
  title: string
  rows: Row[]
  children: ReactNode
  choices?: Choice[]
  papers?: { current: string; change: (filter: string) => void }
}
const options: Choice[] = [
  ['all', 'Tất cả trạng thái'],
  ['new', 'Chưa làm'],
  ['active', 'Đang làm'],
  ['done', 'Hoàn thành'],
]
export function Overview({ title, rows, children, choices = options, papers }: ListProps) {
  const select = useRef<HTMLSelectElement>(null)
  const [filter, setFilter] = useState(papers?.current || 'all')
  const change = (value: string) => {
    setFilter(value)
    papers?.change(value)
  }
  const matched = rows.map(({ kind }, i) => {
    if (filter === 'sample') return i < 2
    if (filter === 'extra') return i >= 2
    return filter === 'all' || kind === (filter === 'current' ? 'active' : filter)
  })
  const n = matched.filter(Boolean).length
  return (
    <div className="u-columns">
      <section>
        <div className="u-between u-list-title">
          <h2>
            {title} <span className="u-count">{n}</span>
          </h2>
          <select
            ref={select}
            aria-label="Lọc danh sách"
            className="u-select"
            id={papers ? 'paper-filter' : 'u-state'}
            value={filter}
            onChange={(e) => change(e.target.value)}
          >
            {choices.map(([v, t]) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="u-entries" id={papers ? 'papers' : undefined}>
          {rows.map((row, i) =>
            papers && !matched[i] ? null : <Entry key={i} row={row} i={i} hidden={!matched[i]} />,
          )}
          {papers && !n && (
            <div className="panel empty">
              <Icon name="book" />
              <h3>Chưa có đề ở mục này.</h3>
              <button className="btn outline" onClick={() => change('all')}>
                Xem tất cả đề
              </button>
            </div>
          )}
        </div>
        {!papers && (
          <div className="u-panel u-empty" hidden={!!n}>
            Chưa có bài phù hợp.{' '}
            <button
              data-reset-list=""
              type="button"
              onClick={() => {
                change('all')
                select.current?.focus()
              }}
            >
              Xem tất cả
            </button>
          </div>
        )}
      </section>
      <div className="u-sidebar">{children}</div>
    </div>
  )
}
