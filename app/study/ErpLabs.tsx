import { Fragment, useState, type ReactNode } from 'react'
import { shuffled, range, pad } from '../exams/shared'
import { sums, journal, ledger, tf, diagrams, D } from '../content/is336.json'

const rand = (n: number) => Math.floor(Math.random() * n)
const fmt = (x: number) => Number(x.toFixed(3)).toLocaleString('vi-VN')
function math(i: number) {
  let a = rand(8) + 2,
    b = rand(7) + 3,
    c = rand(5) + 1,
    p = (rand(5) + 3) * 10,
    z = p + 10 * c,
    u = 2 * a,
    v = 3 * a,
    k = u + a,
    ave = (u * p + v * z) / (u + v),
    cost = u * p + a * z,
    base = 'Tồn đầu ' + u + ' chiếc giá ' + p + ', nhập ' + v + ' chiếc giá ' + z + '. ',
    sold = base + 'Sau đó xuất ' + k + ' chiếc. ',
    x = a * b
  const list: [string, number, string][] = [
    [
      base + 'Đơn giá bình quân mới?',
      ave,
      '(' + u + ' × ' + p + ' + ' + v + ' × ' + z + ') / ' + (u + v),
    ],
    [sold + 'Trị giá xuất FIFO?', cost, u + ' × ' + p + ' + ' + a + ' × ' + z],
    [sold + 'Trị giá tồn cuối FIFO?', (v - a) * z, v - a + ' chiếc lô mới × ' + z],
    [
      base + 'Giá chuẩn vẫn là ' + (p + 5) + '. Xuất ' + a + ' chiếc trị giá bao nhiêu?',
      a * (p + 5),
      a + ' × ' + (p + 5),
    ],
    [
      'Cần làm ' +
        x +
        ' bàn, mỗi bàn 3 tấm, sẵn có ' +
        u +
        ', sắp về đúng hạn ' +
        b +
        ', cần giữ dự phòng ' +
        c +
        '. Mua bao nhiêu tấm?',
      3 * x + c - u - b,
      x + ' × 3 + ' + c + ' − ' + u + ' − ' + b,
    ],
    [
      'Thiếu ' + (x + 1) + ' chiếc. Gói ' + b + ' chiếc, mua tròn gói tối thiểu bao nhiêu chiếc?',
      x + b,
      'Làm tròn lên ' + (a + 1) + ' gói × ' + b,
    ],
    [
      'Có ' + b + ' giờ máy. Mỗi chi tiết cần ' + 5 * c + ' phút. Tối đa bao nhiêu chi tiết hoàn chỉnh?',
      Math.floor((12 * b) / c),
      'Lấy phần nguyên của ' + b + ' × 60 / ' + 5 * c,
    ],
    [
      'Một kệ dùng ' +
        c +
        ' tấm giá ' +
        p +
        ' mỗi tấm, ' +
        15 * a +
        ' phút máy giá ' +
        4 * b +
        ' mỗi giờ. Giá thành nếu chỉ có hai khoản?',
      c * p + a * b,
      c + ' × ' + p + ' + ' + 15 * a + ' / 60 × ' + 4 * b,
    ],
    [
      'Bán ' + x + ' chiếc giá ' + z + ', vốn ' + p + ' mỗi chiếc. Chi phí quản lý ' + a + '. Lãi gộp?',
      x * (z - p),
      x + ' × (' + z + ' − ' + p + '), chưa trừ quản lý',
    ],
    [
      'Bán chịu giá chưa thuế ' + p * 10 + ', VAT 10%. Khách đã trả ' + p * 3 + '. Còn phải thu?',
      8 * p,
      p * 10 + ' × 1,1 − ' + p * 3,
    ],
    [
      'Tồn dự báo ' +
        a +
        ', Min ' +
        (a + b) +
        ', Max ' +
        3 * x +
        '. Bổ sung lên Max, bội số 1. Cần bao nhiêu?',
      3 * x - a,
      'Dưới Min nên lấy ' + 3 * x + ' − ' + a,
    ],
    [
      'Dự báo hai kỳ đều ' + z + '. Thực tế ' + (z - a) + ' và ' + (z + b) + '. Tính MAE.',
      (a + b) / 2,
      '(' + a + ' + ' + b + ') / 2',
    ],
    [
      'Dở dang đầu kỳ ' +
        u +
        ', chi phí phát sinh ' +
        z +
        ', hoàn thành chuyển kho ' +
        p +
        '. Dở dang cuối kỳ?',
      u + z - p,
      u + ' + ' + z + ' − ' + p,
    ],
    [
      'Chuẩn bị máy ' +
        a * 10 +
        ' phút một lần, chạy ' +
        b +
        ' chiếc × 10 phút. Đơn giá 60 mỗi giờ. Tổng chi phí máy?',
      (a + b) * 10,
      '(' + a * 10 + ' + ' + b + ' × 10) / 60 × 60',
    ],
    [sold + 'Trị giá xuất theo AVCO?', k * ave, 'Đơn giá ' + ave + ' × ' + k],
    [
      'Bán ' +
        x +
        ' chiếc giá ' +
        z +
        ' vốn ' +
        p +
        '. Khách trả ' +
        a +
        ' chiếc nhập lại toàn giá vốn. Lãi gộp còn bao nhiêu?',
      (x - a) * (z - p),
      '(' + x + ' − ' + a + ') × (' + z + ' − ' + p + ')',
    ],
    [
      'Đặt 100 sản phẩm, lần đầu nhận ' +
        (50 + a * 5) +
        ' chiếc. Tỷ lệ đáp ứng lần đầu là bao nhiêu phần trăm? Nhập số.',
      50 + a * 5,
      'Lượng giao lần đầu / lượng đặt × 100',
    ],
    [
      'Ngày ' +
        a +
        ' trả tiền nguyên liệu. Ngày ' +
        (a + b + 10) +
        ' cùng tháng thu tiền khách. Chu kỳ cash-to-cash giản lược bao nhiêu ngày?',
      b + 10,
      a + b + 10 + ' − ' + a,
    ],
    [
      'Trong 50 đơn, ' + a + ' đơn trễ, còn lại đúng hạn. Tỷ lệ giao đúng hạn theo phần trăm? Nhập số.',
      100 - a * 2,
      '(50 − ' + a + ') / 50 × 100',
    ],
    [
      'Dự kiến bán ' +
        z +
        ' hộp, đầu kỳ có ' +
        a +
        ', muốn cuối kỳ còn ' +
        b +
        ' hộp. Không có nguồn nhập khác. Cần sản xuất bao nhiêu?',
      z + b - a,
      z + ' + ' + b + ' − ' + a,
    ],
    [
      'Hạn giao ngày ' + a + ', thực nhận ngày ' + (a + c) + ' cùng tháng. Trễ bao nhiêu ngày lịch?',
      c,
      a + c + ' − ' + a,
    ],
  ]
  return list[i]
}

const journalReasons = [
  'Tiền và vốn cùng tăng.',
  'Quỹ tăng, ngân hàng giảm.',
  'Ngân hàng tăng, quỹ giảm.',
  'Tài sản tăng và phát sinh nghĩa vụ trả.',
  'Thuế được khấu trừ tăng và nợ người bán tăng.',
  'Nợ giảm, tiền giảm.',
  'Chi phí tăng, tồn hàng hóa giảm.',
  'Quyền thu tiền tăng cùng doanh thu.',
  'Tổng khách nợ bao gồm VAT phải nộp.',
  'Tiền tăng, khoản phải thu giảm.',
  'Vật tư chuyển sang chi phí sản xuất.',
  'Dở dang chuyển sang thành phẩm.',
  'Dùng 155 cho thành phẩm tự làm.',
  'Chi phí tăng, quỹ giảm.',
  'Theo dõi bên Có chi tiết khách, chưa ghi doanh thu.',
  'Đưa doanh thu về 0.',
  'Xóa số dư chi phí để tính kết quả.',
  'Lãi làm tăng vốn chủ.',
]
export function Tile({ title, detail, run }: { title: string; detail: string; run: () => void }) {
  return (
    <button className="tile" onClick={run}>
      {title}
      <small>{detail}</small>
    </button>
  )
}
function useFeedback() {
  const [answer, setAnswer] = useState<[boolean, string]>()
  const reply = (
    <div id="reply">
      {answer && (
        <div className={answer[0] ? 'good' : 'bad'}>
          <b>{answer[0] ? 'Chính xác' : 'Xem lại'}</b>　{answer[1]}
        </div>
      )}
    </div>
  )
  return {
    reply,
    feedback: (ok: boolean, s: string) => setAnswer([ok, s]),
    reset: () => setAnswer(undefined),
  }
}
export function labs(frame: (n: number, body: ReactNode) => void, book: (i: number) => void) {
  function calc() {
    frame(
      3,
      <>
        <h2>Bài tính &amp; định khoản</h2>
        <article>
          <h3>Nhập kết quả</h3>Mỗi lần đổi số là một bộ dữ kiện mới. Chọn dạng cần luyện.
          <div className="opts">
            {sums.map((s, i) => (
              <button key={i} onClick={() => numberQ(i)}>
                {s}
              </button>
            ))}
          </div>
        </article>
        <article>
          <h3>Ghi Nợ và Có</h3>18 nghiệp vụ theo cách học trên lớp. Mỗi lượt chọn một cặp tài khoản cho
          đúng phần được hỏi.
          <p>
            <button className="primary" onClick={() => journalQ(0)}>
              Luyện 18 bút toán
            </button>{' '}
            <button onClick={() => book(1)}>Xem bài ABC</button>
          </p>
        </article>
      </>,
    )
  }
  const numberQ = (i: number) => frame(3, <Numerical i={i} />)
  function Numerical({ i }: { i: number }) {
    const [[question, value, solution]] = useState(() => math(i))
    const { reply, feedback } = useFeedback()
    const [raw, edit] = useState('')
    function check() {
      const v = raw.trim().replace(',', '.')
      if (!v || !Number.isFinite(+v)) return feedback(false, 'Hãy nhập một số.')
      feedback(Math.abs(+v - value) < 0.0001, solution + ' = ' + fmt(value))
    }
    return (
      <>
        <h2>{sums[i]}</h2>
        <article>
          <small>
            Đơn vị tiền là nghìn đồng. Nhập số không phân cách hàng nghìn, dấu phẩy hoặc chấm để nhập
            thập phân.
          </small>
          <h3>{question}</h3>
          <input
            id="res"
            inputMode="decimal"
            aria-label="Kết quả"
            placeholder="Kết quả"
            value={raw}
            onChange={(e) => edit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') check()
            }}
          />
          <button className="primary" onClick={check}>
            Kiểm tra
          </button>
          {reply}
        </article>
        <div className="opts">
          <button onClick={() => numberQ(i)}>Đổi số</button>
          <button onClick={() => numberQ((i + 1) % sums.length)}>Dạng tiếp</button>
          <button onClick={calc}>Danh sách</button>
        </div>
      </>
    )
  }
  const journalQ = (i: number) => frame(3, <Journal i={i} />)
  function Journal({ i }: { i: number }) {
    const [title, d, c] = journal[i] as [string, number, number],
      { reply, feedback } = useFeedback()
    const [debit, setDebit] = useState(0),
      [credit, setCredit] = useState(0)
    const options = ['Chọn tài khoản', ...ledger].map((x, j) => (
      <option key={j} value={j}>
        {x}
      </option>
    ))
    function check() {
      feedback(
        debit === d + 1 && credit === c + 1,
        'Nợ ' + ledger[d] + ' / Có ' + ledger[c] + '. ' + journalReasons[i],
      )
    }
    return (
      <>
        <h2>Định khoản {i + 1} / 18</h2>
        <article>
          <h3>{title}</h3>
          <div className="opts">
            Nợ{' '}
            <select id="debit" aria-label="Nợ" onChange={(e) => setDebit(+e.target.value)}>
              {options}
            </select>{' '}
            Có{' '}
            <select id="credit" aria-label="Có" onChange={(e) => setCredit(+e.target.value)}>
              {options}
            </select>
          </div>
          <button className="primary" onClick={check}>
            Đối chiếu
          </button>
          {reply}
        </article>
        <div className="opts">
          <button onClick={() => journalQ((i + 1) % journal.length)}>Bút toán tiếp</button>
          <button onClick={calc}>Tất cả dạng</button>
        </div>
      </>
    )
  }
  function lab() {
    frame(
      4,
      <>
        <h2>Thực hành theo dạng</h2>
        <div className="two">
          <Tile
            title="Đọc sơ đồ mua hàng P2P"
            detail="6 câu trên sơ đồ Camunda của nhóm"
            run={() => diagram(0)}
          />
          <Tile
            title="Đọc sơ đồ bán hàng O2C"
            detail="6 câu về giao, trả và giảm công nợ"
            run={() => diagram(1)}
          />
          <Tile title="Ghép thuật ngữ" detail="5 cặp ngẫu nhiên mỗi lượt" run={matching} />
          <Tile title="Đúng hay sai" detail="16 nhận định và lý do" run={() => truth(0)} />
          <Tile title="Bài tính đổi số" detail="21 dạng, có lời giải theo dữ kiện" run={calc} />
          <Tile title="BPMN trên giấy" detail="Hai đề vẽ từ giấy trắng" run={drawing} />
        </div>
        <h2>Xếp đúng thứ tự</h2>
        <div className="opts">
          {D.seq.map((s, i) => (
            <button key={i} onClick={() => sortQ(i)}>
              {s[0]}
            </button>
          ))}
        </div>
      </>,
    )
  }
  const truth = (i: number) => frame(4, <Truth i={i} />)
  function Truth({ i }: { i: number }) {
    const [q, v, s] = tf[i],
      { feedback, reply } = useFeedback()
    return (
      <>
        <h2>Đúng hay sai · {i + 1}/16</h2>
        <article>
          <h3>{q}</h3>
          <div className="opts">
            {[1, 0].map((b) => (
              <button key={b} onClick={() => feedback(v === b, String(s))}>
                {b ? 'Đúng' : 'Sai'}
              </button>
            ))}
          </div>
          {reply}
        </article>
        <div className="opts">
          <button onClick={() => truth((i + 1) % tf.length)}>Tiếp theo</button>
          <button onClick={lab}>Chọn dạng</button>
        </div>
      </>
    )
  }
  const matching = () => frame(4, <Matching />)
  function Matching() {
    const [rows] = useState(() => shuffled(D.term).slice(0, 5)),
      [options] = useState(() => shuffled(rows))
    const [selected, select] = useState<number[]>([]),
      [results, mark] = useState<boolean[]>([])
    const { feedback, reply } = useFeedback()
    function check() {
      const flags = rows.map((x, i) => options[selected[i] - 1] === x)
      mark(flags)
      const n = flags.filter(Boolean).length
      feedback(n === 5, n + '/5. Thứ tự đúng là ' + rows.map((x) => x[1]).join(' → '))
    }
    return (
      <>
        <h2>Ghép thuật ngữ</h2>
        <article>
          {rows.map((x, i) => (
            <Fragment key={i}>
              <p>{x[2]}</p>
              <select
                id={'m' + i}
                aria-label={String(x[2])}
                onChange={(e) => {
                  const a = [...selected]
                  a[i] = +e.target.value
                  select(a)
                }}
                style={{
                  borderColor: results.length ? (results[i] ? '#108261' : '#cd5020') : undefined,
                }}
              >
                {['Chọn thuật ngữ', ...options.map((o) => o[1])].map((s, j) => (
                  <option key={j} value={j}>
                    {s}
                  </option>
                ))}
              </select>
            </Fragment>
          ))}
          {reply}
        </article>
        <div className="opts">
          <button className="primary" onClick={check}>
            Kiểm tra
          </button>
          <button onClick={matching}>Bộ khác</button>
          <button onClick={lab}>Chọn dạng</button>
        </div>
      </>
    )
  }
  const sortQ = (i: number) => frame(4, <Order i={i} />)
  function Order({ i }: { i: number }) {
    const [title, ...steps] = D.seq[i]
    const [left, setLeft] = useState(() => shuffled(steps)),
      [chosen, setChosen] = useState<string[]>([])
    const { feedback, reply, reset } = useFeedback()
    function move(k: number, forward: boolean) {
      const a = [...left],
        b = [...chosen]
      ;(forward ? b : a).push((forward ? a : b).splice(k, 1)[0])
      setLeft(a)
      setChosen(b)
      reset()
    }
    return (
      <>
        <h2>{title}</h2>
        <article>
          Nhấn từng bước theo thứ tự. Nhấn vào bước đã chọn để trả lại.
          <div className="opts">
            {left.map((x, k) => (
              <button key={k} onClick={() => move(k, true)}>
                {x}
              </button>
            ))}
          </div>
          <hr />
          {chosen.map((x, k) => (
            <p key={k}>
              <button onClick={() => move(k, false)}>
                {k + 1}. {x}
              </button>
            </p>
          ))}
          {reply}
        </article>
        <div className="opts">
          <button
            className="primary"
            onClick={() => feedback(steps.join() === chosen.join(), steps.join(' → '))}
          >
            Đối chiếu
          </button>
          <button onClick={() => sortQ((i + 1) % D.seq.length)}>Luồng kế tiếp</button>
          <button onClick={lab}>Chọn dạng</button>
        </div>
      </>
    )
  }
  const diagram = (i: number, n = 0) => frame(4, <Diagram i={i} n={n} />)
  function Diagram({ i, n }: { i: number; n: number }) {
    const [q, v, why] = diagrams[i][n],
      { feedback, reply } = useFeedback(),
      [large, zoom] = useState(false)
    return (
      <>
        <div className="row">
          <h2>{i ? 'Đọc sơ đồ O2C' : 'Đọc sơ đồ P2P'}</h2>
          <button onClick={lab}>Chọn dạng</button>
        </div>
        <div className="row">
          <span className="tag">Câu {n + 1} / 6</span>
          <button onClick={() => zoom(!large)}>Phóng to hoặc thu nhỏ</button>
        </div>
        <p>
          <small>Nhấn ảnh để phóng to rồi cuộn ngang. Dùng mã trên sơ đồ của nhóm 14.</small>
        </p>
        <div
          style={{
            overflow: 'auto',
            maxHeight: '53vh',
            background: 'white',
            border: '1px solid #ccd5ce',
            borderRadius: 10,
          }}
        >
          <img
            id="diagram"
            tabIndex={0}
            alt="Sơ đồ nghiệp vụ Wood Style"
            style={{
              display: 'block',
              width: large ? '1940px' : '100%',
              cursor: large ? 'zoom-out' : 'zoom-in',
            }}
            onClick={() => zoom(!large)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') zoom(!large)
            }}
            src={D.img[i]}
          />
        </div>
        <article>
          <h3>{q}</h3>
          <div className="opts">
            {range(10, 1).map((k) => {
              const code = (i ? 'O' : 'P') + pad(k)
              return (
                <button key={k} onClick={() => feedback(code === v, v + ' · ' + why)}>
                  {code}
                </button>
              )
            })}
          </div>
          {reply}
        </article>
        <div className="row">
          <button onClick={() => diagram(1 - i)}>Đổi sơ đồ</button>
          <button className="primary" onClick={() => diagram(n === 5 ? 1 - i : i, (n + 1) % 6)}>
            Câu tiếp →
          </button>
        </div>
      </>
    )
  }
  function drawing() {
    frame(
      4,
      <>
        <h2>Vẽ từ đề bài trên giấy</h2>
        <article>
          <h3>Giao thiếu nguyên liệu</h3>Wood Style gửi đơn mua. Nhà cung cấp giao 7 trong 10 tấm. Kho
          kiểm đếm, mua hàng liên hệ giao bù khi thiếu. Chỉ chuyển cho kế toán đối chiếu khi nhận đủ. Hãy
          tự vẽ trước khi mở gợi ý.
          <details>
            <summary>Kiểm tra sơ đồ</summary>
            <ol>
              <li>
                Hai pool cho doanh nghiệp và nhà cung cấp. Ba lane nội bộ cho mua hàng, kho và kế toán.
              </li>
              <li>
                Sự kiện bắt đầu và kết thúc là vòng tròn, tác vụ là chữ nhật bo góc có tên động từ và đối
                tượng.
              </li>
              <li>
                Cổng XOR nhận đủ có nhãn Đủ và Thiếu. Thiếu quay lại kiểm đếm sau giao bù. Đủ đi đến đối
                chiếu.
              </li>
              <li>Luồng tuần tự trong doanh nghiệp. Gửi đơn và giao bù dùng thông điệp giữa hai bên.</li>
            </ol>
          </details>
          <button onClick={() => diagram(0)}>Đối chiếu sơ đồ nhóm</button>
        </article>
        <article>
          <h3>Khách từ chối hoặc trả hàng</h3>Vẽ luồng từ gửi báo giá đến thu tiền. Khách có thể từ chối.
          Nếu đồng ý nhưng thiếu tồn, phải sản xuất xong mới giao. Sau thu tiền có thể phát sinh trả
          hàng.
          <details>
            <summary>Kiểm tra sơ đồ</summary>Kiểm tra ba quyết định riêng. Từ chối phải có điểm kết thúc.
            Thiếu hàng phải đi qua sản xuất rồi mới nhập lại luồng giao. Trả hàng cần cả bước nhận lại và
            điều chỉnh tài chính. Không dùng cổng AND đồng bộ hai nhánh loại trừ nhau.
          </details>
          <button onClick={() => diagram(1)}>Đối chiếu sơ đồ nhóm</button>
        </article>
      </>,
    )
  }
  return { lab, calc, drawing }
}
