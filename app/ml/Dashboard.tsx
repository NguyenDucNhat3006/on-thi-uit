import { useState } from 'react'
import { Cover, Overview, type Row } from '../shared/Overview'
import { Panel, Progress, Shortcut } from '../shared/Panels'
import { essayKey } from '../shared/store'
import { StillLife } from '../shared/Volume'
import chapters from './chapters.json'
import { readAnswer, wordFile } from './Sheet'
export const pad = (i: number) => String(i + 1).padStart(2, '0')
export function Dashboard({ marks }: { marks: Record<number, boolean> }) {
  const [show, setShow] = useState(false)
  const items = chapters.map((ch, i) => ({
    done: ch.qs.filter((_, j) => readAnswer(essayKey(i, false, j)).trim()).length,
    total: ch.qs.length,
    extra: ch.extra.filter((_, j) => readAnswer(essayKey(i, true, j)).trim()).length,
  }))
  const written = items.reduce((n, t) => n + t.done, 0),
    extra = items.reduce((n, t) => n + t.extra, 0)
  const rows: Row[] = chapters.map((ch, i) => {
    const { done, total } = items[i],
      finished = done === total
    return {
      title: 'Câu ' + pad(i) + ' · ' + ch.name,
      meta: [
        ['pen', done + ' / ' + total + ' ý đã viết'],
        ['book', ch.en],
      ],
      status: finished ? 'Đã viết đủ' : done ? 'Đang làm' : 'Chưa làm',
      kind: finished ? 'done' : done ? 'active' : 'new',
      action: { href: '#0/' + i },
      label: finished ? 'Xem lại' : done ? 'Tiếp tục' : 'Bắt đầu',
    }
  })
  const ongoing = items.findIndex((t) => t.done > 0 && t.done < t.total)
  const next =
    ongoing >= 0
      ? ongoing
      : Math.max(
          0,
          items.findIndex((t) => t.done < t.total),
        )
  const saved = chapters.map((_, i) => i).filter((i) => marks[i])
  return (
    <>
      <Cover
        code="CS114"
        name="Máy học"
        title="Ôn thi cuối kỳ Máy học"
        subtitle="10 câu gốc · 36 ý tự luận · 20 câu lý thuyết"
        art={<StillLife course="CS114" />}
        actions={[
          [(ongoing >= 0 ? 'Tiếp tục câu ' : 'Mở câu ') + pad(next), 'pen', { href: '#0/' + next }],
          ['Luyện lý thuyết', 'zap', { href: '#1/0' }],
          ['Tải đề Word', 'download', wordFile],
        ]}
      />
      <Overview
        title="Danh sách câu hỏi"
        rows={rows}
        choices={[
          ['all', 'Tất cả trạng thái'],
          ['new', 'Chưa làm'],
          ['active', 'Đang làm'],
          ['done', 'Đã viết đủ'],
        ]}
      >
        <Progress
          n={written}
          total={36}
          unit="Ý trong đề gốc"
          detail="Lý thuyết đã viết"
          value={extra + ' / 20'}
          caption="Đã viết"
        >
          <Shortcut
            label="Câu đã lưu"
            icon="save"
            color={3}
            action={{ onClick: () => setShow(!show) }}
            value={saved.length}
          />
          <div id="cs-saved" hidden={!show}>
            {saved.length ? (
              saved.map((id) => (
                <Shortcut
                  key={id}
                  label={chapters[id].name}
                  icon="paper"
                  color={0}
                  action={{ href: '#0/' + id }}
                />
              ))
            ) : (
              <p>Mở một câu và bấm Lưu câu để xem lại ở đây.</p>
            )}
          </div>
        </Progress>
        <Panel title="Ôn tập trọng tâm">
          <Shortcut
            label="Luyện lý thuyết"
            icon="pen"
            color={1}
            action={{ href: '#1/0' }}
            value={20}
          />
          <Shortcut
            label="Đọc toàn bộ lời giải"
            icon="book"
            color={2}
            action={{ href: '#2/0' }}
            value={10}
          />
          <Shortcut
            label="In hoặc lưu PDF"
            icon="paper"
            color={0}
            action={{ onClick: () => window.print() }}
          />
        </Panel>
      </Overview>
    </>
  )
}
