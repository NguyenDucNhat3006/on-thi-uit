import { type CSSProperties, type ReactNode } from 'react'
import { Icon, colors, type SymbolName } from './icons'
export type Action =
  | { href: string; download?: string }
  | { onClick: () => void }
  | { 'data-a': string }
  | { 'data-act': string }
export function Link({
  action,
  className,
  children,
  title,
}: {
  action: Action
  className: string
  children: ReactNode
  title?: string
}) {
  const props = { className, children, title }
  return 'href' in action ? <a {...props} {...action} /> : <button {...props} {...action} />
}
export function Panel({
  title,
  children,
  chart = false,
}: {
  title: string
  children: ReactNode
  chart?: boolean
}) {
  return (
    <section className="u-panel">
      <div className="u-between">
        <h3>{title}</h3>
        {chart && <Icon name="chart" />}
      </div>
      {children}
    </section>
  )
}
export function Shortcut({
  label,
  icon,
  color,
  action,
  value,
  title,
}: {
  label: string
  icon: SymbolName
  color: number
  action: Action
  value?: string | number
  title?: string
}) {
  return (
    <Link action={action} className="u-shortcut" title={title}>
      <span className="u-square" style={{ '--uc': colors[color] } as CSSProperties}>
        <Icon name={icon} />
      </span>
      <span>{label}</span>
      {value != null && <span className="u-count">{value}</span>}
      <Icon name="go" />
    </Link>
  )
}
export function Progress({
  n,
  total,
  unit,
  detail,
  value,
  children,
  caption = 'Hoàn thành',
}: {
  n: number
  total: number
  unit: string
  detail: string
  value: number | string
  children?: ReactNode
  caption?: string
}) {
  const pct = total ? Math.min(100, Math.round((n * 100) / total)) : 0
  return (
    <Panel title="Tiến độ của bạn" chart>
      <div className="u-stat">
        <div className="u-ring" style={{ '--pct': pct + '%' } as CSSProperties}>
          <div>
            {pct}%<small>{caption}</small>
          </div>
        </div>
        <div className="u-metrics">
          <span>{unit}</span>
          <b>
            {n} / {total}
          </b>
          <span>{detail}</span>
          <b>{value}</b>
        </div>
      </div>
      {children && <div className="u-links">{children}</div>}
    </Panel>
  )
}
