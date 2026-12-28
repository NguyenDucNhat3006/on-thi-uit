import { useState, type ReactNode } from 'react'
import { Cover, Overview, Entry, type Row } from '../shared/Overview'
import { Panel, Shortcut, Progress } from '../shared/Panels'
type DesignProps = {
  run: (s: string) => void
  art: ReactNode
  savedOnly: boolean
  papers: {
    title: string
    theme: string
    topic: string
    marked: boolean
    kind: Row['kind']
    status: string
  }[]
  start: number
  action: string
  taken: number
  mastered: number
  again: number
  total: number
  marks: number
  topics: { label: string; count: number }[]
  filter: string
  change: (value: string) => void
  toggle: (i: number) => boolean
}
const symbols = ['layers', 'cards', 'book', 'mc', 'pen'] as const
function Flag({ active, toggle }: { active: boolean; toggle: () => void }) {
  const label = active ? 'Bỏ lưu' : 'Lưu lại'
  return (
    <button
      type="button"
      className={'ib' + (active ? ' on' : '')}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <svg
        width="19"
        height="19"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      </svg>
    </button>
  )
}
export function Design(p: DesignProps) {
  const act = (s: string) => ({ 'data-act': s, onClick: () => p.run(s) })
  const [marked, setMarked] = useState(() => p.papers.map((t) => t.marked))
  const count = p.marks + marked.filter(Boolean).length - p.papers.filter((t) => t.marked).length
  function toggle(i: number) {
    const active = p.toggle(i)
    setMarked(marked.map((v, j) => (i === j ? active : v)))
  }
  const rows: Row[] = p.papers.map(({ title, theme, topic, kind, status }, i) => ({
    title,
    action: { href: '#paper/' + i },
    style: 'pLink',
    kind,
    status,
    label: kind === 'new' ? 'Bắt đầu' : kind === 'active' ? 'Tiếp tục' : 'Xem bài',
    extra: <Flag active={marked[i]} toggle={() => toggle(i)} />,
    meta: [
      ['layers', theme],
      ['pen', topic],
      ['clock', '90 phút'],
    ],
  }))
  if (p.savedOnly)
    return rows.map((row, i) => (marked[i] ? <Entry key={i} row={row} i={i} hidden={false} /> : null))
  return (
    <>
      <Cover
        art={p.art}
        code="EC312"
        name="Thiết kế hệ thống thương mại điện tử"
        title="Ôn thi Thiết kế hệ thống"
        subtitle="12 đề thi thử · 4 sơ đồ và 1 câu tự luận · 90 phút"
        actions={[
          [p.action, 'paper', act('go:paper/' + p.start)],
          ['Đề ngẫu nhiên', 'shuffle', act('randomExam')],
        ]}
      />
      <Overview
        title="Bộ đề thi thử"
        rows={rows}
        choices={[
          ['all', 'Tất cả trạng thái'],
          ['sample', 'Theo đề mẫu'],
          ['extra', 'Tự luyện'],
          ['current', 'Đang làm'],
          ['done', 'Đã nộp'],
        ]}
        papers={{ current: p.filter, change: p.change }}
      >
        <Progress
          n={p.taken}
          total={rows.length}
          unit="Đề đã chấm"
          detail="Bài đã nắm"
          value={p.mastered + ' / ' + p.total}
          caption="Đã chấm"
        >
          <Shortcut
            label="Bài cần ôn lại"
            icon="repeat"
            color={4}
            action={act('topic:again')}
            value={p.again}
          />
          <Shortcut
            label="Nội dung đã lưu"
            icon="save"
            color={3}
            action={act('go:saved')}
            value={count}
          />
        </Progress>
        <Panel title="Luyện theo dạng">
          {p.topics.map(({ label, count }, i) => (
            <Shortcut
              key={label}
              label={label}
              icon={symbols[i]}
              color={(i + 1) % 5}
              action={act('topic:' + i)}
              value={count}
            />
          ))}
          <Shortcut
            label="Tất cả bài luyện"
            icon="paper"
            color={5}
            action={act('topic:all')}
            value={p.total}
          />
        </Panel>
        <Panel title="Thông tin đề thi">
          <Shortcut label="Cấu trúc và thang điểm" icon="info" color={0} action={act('structure')} />
          <Shortcut label="Sổ tay 4 mặt A4" icon="book" color={1} action={act('go:aid')} />
        </Panel>
      </Overview>
    </>
  )
}
