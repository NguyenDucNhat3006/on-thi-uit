import type { ReactNode } from 'react'
import { Cover, Overview, type Row } from '../shared/Overview'
import { Progress, Panel, Shortcut } from '../shared/Panels'
type ErpProps = {
  art: ReactNode
  topics: { title: string; right: number; total: number; active: boolean; start: () => void }[]
  seen: number
  wrong: number
  right: number
  total: number
  essays: number
  cases: number
  terms: number
  saved: number
  best: string | null
} & Record<
  'practice' | 'exams' | 'errors' | 'stars' | 'essay' | 'calc' | 'lab' | 'abc' | 'cards' | 'outline',
  () => void
>
export function Erp(p: ErpProps) {
  const rows: Row[] = p.topics.map(({ title, total, right, active, start }) => ({
    title,
    action: { onClick: start },
    meta: [
      ['mc', total + ' câu trắc nghiệm'],
      ['check', right + ' câu đúng'],
    ],
    status: right === total ? 'Đã đúng hết' : active ? 'Đang ôn' : 'Chưa làm',
    kind: right === total ? 'done' : active ? 'active' : 'new',
    label: active ? 'Luyện lại' : 'Bắt đầu',
  }))
  return (
    <>
      <Cover
        art={p.art}
        code="IS336"
        name="Hoạch định nguồn lực doanh nghiệp"
        title="Ôn thi cuối kỳ ERP"
        subtitle={'4 đề thi thử · ' + p.total + ' câu trắc nghiệm · ' + p.essays + ' câu tự luận'}
        actions={[
          ['Luyện 10 câu', 'zap', { onClick: p.practice }],
          ['Chọn đề thi', 'paper', { onClick: p.exams }],
        ]}
      />
      <Overview title="Luyện theo chủ đề" rows={rows}>
        <Progress
          n={p.seen}
          total={p.total}
          unit="Câu đã làm"
          detail="Trả lời đúng"
          value={p.right + ' / ' + p.total}
        >
          <Shortcut
            label="Sổ sai"
            icon="wrong"
            color={4}
            action={{ onClick: p.errors }}
            value={p.wrong}
          />
          <Shortcut
            label="Câu đã lưu"
            icon="save"
            color={3}
            action={{ onClick: p.stars }}
            value={p.saved}
          />
        </Progress>
        <Panel title="Ôn tập trọng tâm">
          <Shortcut
            label="Tự luận và tình huống"
            icon="pen"
            color={1}
            action={{ onClick: p.essay }}
            value={p.essays + p.cases}
          />
          <Shortcut label="Bài tính và định khoản" icon="calc" color={2} action={{ onClick: p.calc }} />
          <Shortcut label="Luyện nghiệp vụ" icon="layers" color={3} action={{ onClick: p.lab }} />
          <Shortcut label="Kế toán ABC" icon="paper" color={4} action={{ onClick: p.abc }} />
          <Shortcut
            label="Thẻ ghi nhớ"
            icon="cards"
            color={0}
            action={{ onClick: p.cards }}
            value={p.terms}
          />
          <Shortcut label="Bám sát đề cương" icon="book" color={5} action={{ onClick: p.outline }} />
        </Panel>
        <Panel title="Thi thử 75 phút">
          <p>
            4 đề cố định gồm 140 câu trắc nghiệm không lặp. Trắc nghiệm 7 điểm, tự luận và tình huống 3
            điểm. Không dùng tài liệu.
          </p>
          {p.best && (
            <p>
              Điểm cao nhất <b>{p.best}/10</b>
            </p>
          )}
        </Panel>
      </Overview>
    </>
  )
}
