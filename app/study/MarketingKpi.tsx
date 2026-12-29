import { useState } from 'react'
import { Icon } from '../shared/icons'
const sample = ['20000', '500', '20', '1500000', '6000000']
const labels = [
  'Lượt hiển thị',
  'Lượt nhấp',
  'Đơn đã xác nhận',
  'Chi phí quảng cáo (đ)',
  'Doanh thu quy cho quảng cáo (đ)',
]
const number = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 })
const rows: [string, string, number, number, string][] = [
  ['CTR', 'Lượt nhấp ÷ Lượt hiển thị × 100', 1, 0, '%'],
  ['CVR', 'Đơn xác nhận ÷ Lượt nhấp × 100', 2, 1, '%'],
  ['CPA', 'Chi phí quảng cáo ÷ Đơn xác nhận', 3, 2, ' đ'],
  ['ROAS', 'Doanh thu quy cho quảng cáo ÷ Chi phí quảng cáo', 4, 3, ' lần'],
]
export function Calculator() {
  const [values, update] = useState(sample)
  const nums = values.map((v) => (v === '' ? NaN : Number(v)))
  return (
    <div className="mk-calculator">
      <section className="mk-paper">
        <h2>Số liệu chiến dịch</h2>
        {labels.map((label, i) => (
          <label key={i}>
            {label}
            <input
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              value={values[i]}
              onChange={(e) => update(values.map((v, j) => (j === i ? e.target.value : v)))}
            />
          </label>
        ))}
        <button className="u-btn" onClick={() => update(sample)}>
          <Icon name="repeat" />
          Số liệu mẫu
        </button>
      </section>
      <section className="mk-paper">
        <h2>Kết quả</h2>
        <div aria-live="polite">
          {rows.map(([name, formula, a, b, unit]) => {
            const valid = [nums[a], nums[b]].every((v) => Number.isSafeInteger(v) && v >= 0)
            const result =
              valid && nums[b] > 0
                ? number.format((nums[a] / nums[b]) * (unit === '%' ? 100 : 1)) + unit
                : '—'
            return (
              <div className="mk-ratio" key={name}>
                <div>
                  <strong>{name}</strong>
                  <output>{result}</output>
                </div>
                <p>{formula}</p>
                <small>
                  {!valid
                    ? 'Nhập đủ hai số nguyên không âm.'
                    : nums[b] === 0
                      ? 'Mẫu số bằng 0, chưa thể tính.'
                      : number.format(nums[a]) +
                        ' ÷ ' +
                        number.format(nums[b]) +
                        (unit === '%' ? ' × 100' : '')}
                </small>
              </div>
            )
          })}
        </div>
        <p className="mk-caption">
          CVR ở đây tính theo lượt nhấp. Dùng cùng kỳ đo và cùng nhóm khách. ROAS cho biết doanh thu trên một
          đồng quảng cáo, chưa trừ giá vốn và chi phí khác.
        </p>
        <a className="mk-source" href="#topic/2">
          <Icon name="book" />
          Ôn lại đo lường và phân bổ đóng góp
          <Icon name="go" />
        </a>
      </section>
    </div>
  )
}
