import { useState, type CSSProperties, type ReactNode } from 'react'
import { FileIcon, type Row } from '../shared/Overview'
import { paths, type SymbolName } from '../shared/icons'
type CrmProps = {
  archive: boolean
  guide: (note: boolean) => void
  art: ReactNode
  count: number
  avg: string
  saved: number
  errors: number
  calculations: number
  papers: { name: string; minutes: number; kind: Row['kind']; badge: string }[]
  drafts: { title: string; open: () => void }[]
  filter: string
  change: (value: string) => void
  prepare: (i: number) => void
  quick: () => void
  practice: (kind: string) => void
  extra: (kind: string) => void
  flashcards: () => void
}
function I({ name }: { name: SymbolName }) {
  return (
    <svg
      aria-hidden="true"
      className="i"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
function tint(color: string) {
  return { '--t': color } as CSSProperties
}
function Line({
  label,
  icon,
  color,
  run,
  count,
}: {
  label: string
  icon: SymbolName
  color: string
  run: () => void
  count?: number
}) {
  return (
    <button className="line" onClick={run}>
      <span className="sq tint" style={tint(color)}>
        <I name={icon} />
      </span>
      {label}
      <span className="end">{count != null && <span className="num">{count}</span>}</span>
      <I name="go" />
    </button>
  )
}
export function Crm(p: CrmProps) {
  const [filter, setFilter] = useState(p.filter)
  function change(value: string) {
    setFilter(value)
    p.change(value)
  }
  const rows = p.papers
    .map((paper, i) => ({ ...paper, i }))
    .filter((paper) => filter === 'all' || paper.kind === filter)
  const pct = Math.round((100 * p.count) / p.papers.length)
  return (
    <>
      <section className="hero u-cover">
        <div className="u-art">{p.art}</div>
        <div className="code">
          <em>EC213</em>
          <span>Quản trị quan hệ khách hàng và nhà cung cấp</span>
        </div>
        <h1>
          <span>Ôn thi cuối kỳ</span> CRM
        </h1>
        <p>
          {p.archive
            ? 'Bản cũ · 210 câu trắc nghiệm · 18 câu tự luận'
            : '6 đề thi thử · 180 câu trắc nghiệm · 12 câu tự luận'}
        </p>
        <div className="actions">
          <button className="btn primary" onClick={() => p.prepare(-1)}>
            <I name="shuffle" />
            Làm đề ngẫu nhiên
          </button>
          <button className="btn" onClick={() => p.quick()}>
            <I name="zap" />
            Luyện nhanh
          </button>
        </div>
      </section>
      {!p.archive && (
        <div className="examstrip">
          <span className="flexlabel">
            <I name="clock" />
            <b>75 phút</b>
          </span>
          <span className="flexlabel">
            <I name="mc" />
            Trắc nghiệm · 5 điểm
          </span>
          <span className="flexlabel">
            <I name="pen" />
            Tự luận · 3 + 2 điểm
          </span>
          <span className="flexlabel">
            <I name="book" />
            Chương 1–6
          </span>
          <button className="blue" onClick={() => p.guide(true)}>
            Gợi ý chép tay A4 <I name="go" />
          </button>
        </div>
      )}
      <div className="layout">
        <section>
          <div className="between titlebar">
            <div className="flex">
              <h2>Danh sách đề thi</h2>
              <span className="num" id="count">
                {rows.length}
              </span>
            </div>
            <select
              aria-label="Lọc đề thi"
              id="filter"
              value={filter}
              onChange={(e) => change(e.target.value)}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="new">Chưa làm</option>
              <option value="active">Đang làm</option>
              <option value="done">Đã nộp</option>
            </select>
          </div>
          <div className="stack" id="rows">
            {rows.map(({ i, name, badge, minutes, kind }) => (
              <article className="row" key={i}>
                <FileIcon crm />
                <div className="grow">
                  <div className="rowtitle">
                    <h3>{name}</h3>
                    <span
                      className="pill tint"
                      style={tint(
                        kind === 'active'
                          ? 'var(--blue)'
                          : kind === 'done'
                            ? 'var(--green)'
                            : 'var(--soft)',
                      )}
                    >
                      {badge}
                    </span>
                  </div>
                  <div className="meta">
                    <span>
                      <I name="mc" />
                      {p.archive ? 35 : 30} trắc nghiệm
                    </span>
                    <span>
                      <I name="pen" />
                      {p.archive ? 3 : 2} tự luận
                    </span>
                    <span>
                      <I name="clock" />
                      {minutes} phút
                    </span>
                  </div>
                </div>
                <button className="btn" onClick={() => p.prepare(i)}>
                  {kind === 'active' ? 'Tiếp tục' : kind === 'done' ? 'Làm lại' : 'Bắt đầu'}
                  <I name="go" />
                </button>
              </article>
            ))}
            {!rows.length && (
              <div className="panel empty">
                <I name="book" />
                <h3>Chưa có đề phù hợp</h3>
                <p className="muted">Bạn có thể đổi bộ lọc để xem các đề khác.</p>
                <button className="btn primary" onClick={() => change('all')}>
                  Xem tất cả
                </button>
              </div>
            )}
          </div>
        </section>
        <aside className="stack">
          <section className="panel">
            <div className="between">
              <h3>Tiến độ của bạn</h3>
              <span className="flexlabel blue">
                <I name="chart" />
              </span>
            </div>
            <div className="stat">
              <div className="ring" style={{ '--pct': pct + '%' } as CSSProperties}>
                <div>
                  {pct}%<small>Hoàn thành</small>
                </div>
              </div>
              <div className="lines">
                <span className="muted">Đề đã nộp</span>
                <b>{p.count} / 6</b>
                <span className="muted">Điểm trung bình</span>
                <b>{p.avg} / 10</b>
              </div>
            </div>
            <hr />
            <Line
              label="Câu trả lời sai"
              icon="wrong"
              color="var(--red)"
              run={() => p.practice('errors')}
              count={p.errors}
            />
            <Line
              label="Câu đã lưu"
              icon="save"
              color="var(--amber)"
              run={() => p.practice('saved')}
              count={p.saved}
            />
          </section>
          <section className="panel">
            <h3>Ôn tập trọng tâm</h3>
            <div className="topgap">
              <Line
                label="Luyện tự luận"
                icon="pen"
                color="#9361ef"
                run={() => p.practice('essay')}
                count={p.archive ? 18 : 12}
              />
              <Line
                label="Bài tập tính toán"
                icon="calc"
                color="#00a587"
                run={() => p.practice('calc')}
                count={p.calculations}
              />
              <Line
                label="Ghép thuật ngữ"
                icon="layers"
                color="#d97515"
                run={() => p.extra('pairs')}
                count={30}
              />
              <Line
                label="Tình huống đúng / sai"
                icon="mc"
                color="#cc5096"
                run={() => p.extra('situations')}
                count={16}
              />
              {!p.archive && (
                <Line
                  label="Bảng so sánh CRM"
                  icon="layers"
                  color="var(--blue)"
                  run={() => p.guide(false)}
                />
              )}
              <Line label="Thẻ ghi nhớ" icon="cards" color="var(--blue)" run={p.flashcards} count={45} />
            </div>
          </section>
          {p.drafts.length > 0 && (
            <section className="panel">
              <h3>Bài làm dở</h3>
              {p.drafts.map(({ title, open }, i) => (
                <Line key={i} label={title} icon="history" color="var(--blue)" run={open} />
              ))}
            </section>
          )}
        </aside>
      </div>
    </>
  )
}
