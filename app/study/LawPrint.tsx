import { Fragment, type ReactNode } from 'react'
import { pad, range } from '../exams/shared'
import { cases, tests, items, sums, sample, abbr, titles, notes, num, type Progress } from './lawData'
export function Rates() {
  return (
    <>
      <div className="rates">
        <h3>Bảng tỷ lệ theo Điều 5 khoản 2 NĐ 117/2025</h3>
        <p className="minor">
          Dùng khi đề yêu cầu áp dụng NĐ 117. Văn bản này đã được thay thế từ 01/07/2026. Với kỳ sau, tra
          Điều 44 NĐ 252 và luật thuế tương ứng.
        </p>
        <table>
          <thead>
            <tr>
              <th>Loại giao dịch</th>
              <th>GTGT</th>
              <th>
                TNCN
                <br />
                cư trú
              </th>
              <th>
                TNCN
                <br />
                không cư trú
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hàng hóa</td>
              <td>1%</td>
              <td>0,5%</td>
              <td>1%</td>
            </tr>
            <tr>
              <td>Dịch vụ</td>
              <td>5%</td>
              <td>2%</td>
              <td>5%</td>
            </tr>
            <tr>
              <td>Vận tải, dịch vụ gắn với hàng hóa</td>
              <td>3%</td>
              <td>1,5%</td>
              <td>2%</td>
            </tr>
          </tbody>
        </table>
        <p>
          Ví dụ theo bảng, cá nhân cư trú cung cấp dịch vụ trong nước 10 triệu, không ưu đãi. GTGT = 10 ×
          5% = 0,5 triệu. TNCN = 10 × 2% = 0,2 triệu. Tổng khấu trừ 0,7 triệu. Đây là số khấu trừ giao
          dịch, chưa phải quyết toán năm.
        </p>
      </div>
    </>
  )
}
export function TaxTable() {
  return (
    <>
      <h3>Chọn văn bản theo câu hỏi</h3>
      <div className="sourcegrid">
        <b>Ai nộp?</b>
        <span>NĐ 252/2026, Điều 43–46. Xét chủ thể, đặt hàng, thanh toán, thời điểm và đơn trả.</span>
        <b>Ngưỡng</b>
        <span>
          NĐ 68/2026 và NĐ 141/2026. Cộng các kênh theo năm. Phân biệt doanh thu, thu nhập và tiền về.
        </span>
        <b>Hộ tự khai</b>
        <span>
          TT 18/2026, TT 50/2026 và phần sửa liên quan tại TT 89. Tra VBHN 24/2026, mẫu 01/TKN-CNKD,
          01/CNKD hoặc 02/CNKD-TNCN-QTT.
        </span>
        <b>Sàn khai</b>
        <span>TT 89/2026, mục 18 Phụ lục I, khoản 2 Điều 99. Kiểm tra chuyển tiếp biểu mẫu.</span>
        <b>Giảm thuế</b>
        <span>
          NĐ 398/2026, Điều 2–3. Kiểm tra đối tượng, doanh thu, năm và điều kiện. Giảm trên số thuế,
          không giảm doanh thu.
        </span>
      </div>
    </>
  )
}

function Sheet({
  title,
  sub,
  children,
  css = '',
}: {
  title: string
  sub: string
  children: ReactNode
  css?: string
}) {
  return (
    <section className={'sheet ' + css}>
      <div className="printHead">
        <span>EC229.R11 · Pháp luật trong thương mại điện tử</span>
        <span>{sub}</span>
      </div>
      <h1>{title}</h1>
      {children}
    </section>
  )
}
function Intro() {
  const index = [
    ['02 · Tổng quan', 'TM 3, 4, 9–10, 14, 27. Phân loại nền tảng, mô hình, thủ tục, xuyên biên giới.'],
    ['03 · Hợp đồng', 'GD 8–11, 14–18, 22–23, 34–38. DS 117, 126, 131, 386, 393, 400.'],
    ['04 · Người tiêu dùng', 'NTD 3–5, 10, 21–25, 30–39, 54, 57. Thông tin, hoàn tiền, bảo hành.'],
    ['05 · Dữ liệu', 'DL 3–4, 9–11, 14, 16–17, 19–24, 28, 30. NTD 19 khoản 3.'],
    ['06 · Nội dung số', 'SHTT 6, 20, 25, 28, 129. QC 8, 15a. AI 11. TM 22–26.'],
    ['07 · Nền tảng và tiền', 'TM 15–17, 34–35. NĐ 52/2024. Dòng tiền, trách nhiệm và khung thuế.'],
    ['08 · Thuế, thông tư', 'NĐ 252 Điều 43–46, 74. NĐ 68, 141, 398. TT 18, 50, 89/2026.'],
  ]
  return (
    <Sheet title="Tra nhanh trong phòng thi" sub="Hướng dẫn · 01">
      <h2>3 câu × 3 ý · 60 phút · Chỉ dùng tài liệu giấy</h2>
      <p>
        Đọc đề 3 phút, mỗi câu 18 phút, rà lại 3 phút. Khoanh chủ thể, thời điểm, loại giao dịch và yêu
        cầu của từng ý. Ghi điều khoản ngay cạnh từng nhận định.
      </p>
      <h2>Khung trả lời mỗi ý</h2>
      <p>
        <b>Vấn đề.</b> Ai đã làm gì, xâm phạm lợi ích nào? <b>Quy tắc.</b> Viện dẫn văn bản, điều khoản,
        điều kiện áp dụng. <b>Phân tích.</b> Ghép từng điều kiện với dữ kiện, xét ngoại lệ và phản biện.{' '}
        <b>Kết luận.</b> Nêu mức chắc chắn, chứng cứ cần thêm, yêu cầu hoặc biện pháp cụ thể.
      </p>

      <h2>Chỉ mục văn bản và trang</h2>
      {index.map(([s, t]) => (
        <p key={s} className="note">
          <b>{s}</b> · {t}
        </p>
      ))}
      <h2>Tên đầy đủ khi viện dẫn</h2>
      {abbr.slice(0, 8).map(([k, v]) => (
        <p key={k}>
          <b>{k}</b> · {v}
        </p>
      ))}
      <h2>Trước khi nộp</h2>
      <p>
        Đủ 9 ý? Tách trách nhiệm shop, sàn, KOL và bên thanh toán? Có dẫn luật, lý do, chứng cứ và cách
        xử lý? Bài thuế đã ghi kỳ, đơn vị, doanh thu các kênh và số nộp thay chưa?
      </p>
      <p className="k">
        Tài liệu tự ôn theo slide EC229.R11 và văn bản đối chiếu cho kỳ 2026. Đề mô phỏng và gợi ý trả
        lời không phải đáp án chính thức.
      </p>
    </Sheet>
  )
}
function Chapter({ c }: { c: number }) {
  const list = c === 7 ? notes.slice(52) : c === 6 ? items(6).slice(0, 7) : items(c)
  return (
    <Sheet
      title={c === 7 ? 'Thuế và thông tư · Kỳ 2026' : 'Chương ' + c + ' · ' + titles[c]}
      sub={'Tra nhanh · ' + pad(c + 1)}
      css="dense"
    >
      {list.map((x) => (
        <article key={x.id} className="note">
          <h3>{x.t}</h3>
          <p>
            {x.a} {x.ex}{' '}
            <span className="k">
              {' '}
              · {x.r} · C{x.c} tr. {x.p}
            </span>
          </p>
        </article>
      ))}
      {c === 6 && <Rates />}
    </Sheet>
  )
}
function Exam({ mode, n, id, runs }: { mode: string; n: number; id?: number; runs: Progress['runs'] }) {
  const title =
    (mode === 'key'
      ? 'Gợi ý đề'
      : mode === 'work'
        ? 'Bài làm đề'
        : mode === 'case'
          ? 'Tình huống'
          : 'Đề') +
    ' ' +
    pad((id ?? n) + 1) +
    ' · ' +
    (id != null ? cases[id].t : tests[n].t)
  const sub =
    mode === 'case' ? 'Tự luận · 18 phút' : mode === 'key' ? 'Đáp án tham khảo' : 'Thi thử · 60 phút'
  return (
    <Sheet title={title} sub={sub} css={mode === 'key' ? '' : 'exam'}>
      {cases
        .filter((c) => (id != null ? c.id === id : c.n === n))
        .map((c) => (
          <Fragment key={c.id}>
            <h2>
              Câu {c.j + 1}. {c.t}
            </h2>
            {mode !== 'key' && <p>{c.p}</p>}
            {c.a.map(([q, a, r], k) => (
              <div key={k} className={mode === 'work' ? '' : 'q'}>
                <p>
                  <b>{'abc'[k]})</b> {q}
                </p>
                {mode === 'key' ? (
                  <p>
                    {a} <span className="k">{r}</span>
                  </p>
                ) : mode === 'work' ? (
                  <p className="hand">{runs[n].txt[c.j * 3 + k] || 'Chưa trả lời'}</p>
                ) : null}
              </div>
            ))}
          </Fragment>
        ))}
    </Sheet>
  )
}
export function Print({ kind, i, runs }: { kind: string; i: number; runs: Progress['runs'] }) {
  switch (kind) {
    case 'sample':
      return (
        <Sheet title="Máy lọc không khí · Bài mẫu" sub="Bài tập Courses" css="dense">
          <p>{cases[3].p.replace('ép đổi', 'đề nghị đổi')}</p>
          {sample.map(([q, a]) => (
            <article key={q} className="note">
              <h3>{q}</h3>
              <p>{a}</p>
            </article>
          ))}
        </Sheet>
      )
    case 'notes':
      return (
        <>
          <Intro />
          {range(7, 1).map((c) => (
            <Chapter key={c} c={c} />
          ))}
        </>
      )
    case 'ch':
      return (
        <>
          <Chapter c={i} />
          {i === 6 && <Chapter c={7} />}
        </>
      )
    case 'tax':
      return (
        <>
          <Chapter c={6} />
          <Chapter c={7} />
          {[0, 6].map((j) => (
            <Sheet
              key={j}
              title="Luyện tính thuế · Triệu đồng"
              sub={'Bài tập ' + (j + 1) + '–' + (j + 6)}
            >
              {sums.slice(j, j + 6).map(([t, p, a, w, r], k) => (
                <article key={k} className="note">
                  <h3>
                    {j + k + 1}. {t}
                  </h3>
                  <p>{p}</p>
                  <p>
                    <b>{num(a)} triệu.</b> {w}
                  </p>
                  <div className="k">{r}</div>
                </article>
              ))}
            </Sheet>
          ))}
        </>
      )
    case 'keys':
    case 'exams':
      return tests.map((_, n) => (
        <Exam key={n} n={n} mode={kind === 'keys' ? 'key' : 'exam'} runs={runs} />
      ))
    case 'case':
      return <Exam n={cases[i].n} id={i} mode="case" runs={runs} />
    default:
      return <Exam n={i} mode={kind} runs={runs} />
  }
}
