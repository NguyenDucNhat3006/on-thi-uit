import type { ReactNode } from 'react'
import { Cover, Overview, type Row } from '../shared/Overview'
import { Progress, Panel, Shortcut } from '../shared/Panels'
type LawProps = {
  navigate: (path: string) => void
  art: ReactNode
  chapters: { title: string; total: number; done: number; active: boolean }[]
  resume?: string
  last: number
  known: number
  total: number
  submitted: number
  tests: number
  wrong: number
  saved: number
  correct: number
  cases: number
}
export function Law(p: LawProps) {
  const go = (path: string) => ({ 'data-a': 'go ' + path, onClick: () => p.navigate(path) })
  const rows: Row[] = p.chapters.map(({ title, total, done, active }, i) => ({
    title: 'Chương ' + (i + 1) + ' · ' + title,
    style: 'chapter',
    action: go('study ' + (i + 1)),
    meta: [
      ['book', total + ' chủ đề'],
      ['check', done + ' đã nhớ'],
      ['paper', 'Slide chương ' + (i + 1)],
    ],
    status: done === total ? 'Đã nhớ' : active ? 'Đang ôn' : 'Chưa ôn',
    kind: done === total ? 'done' : active ? 'active' : 'new',
    label: done === total ? 'Ôn lại' : active ? 'Tiếp tục' : 'Bắt đầu',
  }))
  return (
    <>
      <Cover
        art={p.art}
        code="EC229"
        name="Pháp luật trong thương mại điện tử"
        title="Ôn thi cuối kỳ Pháp luật"
        subtitle="6 chương · 12 đề thi thử · 3 câu tự luận trong 60 phút"
        actions={[
          [p.known ? 'Tiếp tục ôn tập' : 'Bắt đầu ôn tập', 'book', go('study ' + p.last)],
          [
            p.resume ? 'Tiếp tục thi' : 'Thi thử 60 phút',
            'clock',
            go(p.resume ? 'exam ' + p.resume : 'exams'),
          ],
        ]}
      />
      <Overview
        title="Nội dung ôn tập"
        rows={rows}
        choices={[
          ['all', 'Tất cả trạng thái'],
          ['new', 'Chưa ôn'],
          ['active', 'Đang ôn'],
          ['done', 'Đã nhớ'],
        ]}
      >
        <Progress
          n={p.known}
          total={p.total}
          unit="Chủ đề đã nhớ"
          detail="Đề đã nộp"
          value={p.submitted + ' / ' + p.tests}
          caption="Đã nhớ"
        >
          <Shortcut
            label="Câu trả lời sai"
            icon="wrong"
            color={4}
            action={go('practice wrong')}
            value={p.wrong}
          />
          <Shortcut label="Nội dung đã lưu" icon="save" color={3} action={go('saved')} value={p.saved} />
        </Progress>
        <Panel title="Ôn tập trọng tâm">
          <Shortcut
            label="Trắc nghiệm"
            icon="mc"
            color={0}
            action={go('practice')}
            value={p.correct + ' đúng'}
          />
          <Shortcut
            label="Tình huống tự luận"
            icon="pen"
            color={1}
            action={go('practice case')}
            value={p.cases}
          />
          <Shortcut label="Chuyên đề thuế" icon="book" color={2} action={go('tax')} />
          <Shortcut label="Bài tính thuế" icon="calc" color={3} action={go('math')} />
          <Shortcut label="Bài mẫu trên lớp" icon="paper" color={4} action={go('practice sample')} />
        </Panel>
        <Panel title="Phân bổ 60 phút">
          <p>
            <b>3 phút</b> đọc đề, xác định chủ thể và mốc thời gian.
          </p>
          <p>
            <b>54 phút</b> cho 3 câu, mỗi ý khoảng 6 phút.
          </p>
          <p>
            <b>3 phút</b> soát đủ 9 ý và căn cứ.
          </p>
          <p>Được mang tài liệu giấy. Không dùng tài liệu điện tử trong phòng thi.</p>
        </Panel>
      </Overview>
    </>
  )
}
