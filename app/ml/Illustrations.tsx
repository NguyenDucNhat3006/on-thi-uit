import { useState } from 'react'
import './solutions.css'

// z = −4 + x₁ + x₂ for P1 … P6. Use full probabilities, even at the boundaries.
const samples = [
  [-2, 0],
  [-1, 0],
  [1, 1],
  [1, 0],
  [3, 1],
  [-0.5, 1],
].map(([z, actual]) => ({ probability: 1 / (1 + Math.exp(-z)), actual }))
const number = (n: number, places = 2) => n.toFixed(places).replace('.', ',')

function Threshold() {
  const [value, setValue] = useState(80)
  const threshold = value / 100
  const results = samples.map(({ probability, actual }) => {
    const positive = probability >= threshold
    return positive ? (actual ? 'TP' : 'FP') : actual ? 'FN' : 'TN'
  })
  const counts = (kind: string) => results.filter((r) => r === kind).length
  const [tp, tn, fp, fn] = ['TP', 'TN', 'FP', 'FN'].map(counts)
  const scores = [
    ['Accuracy', number((tp + tn) / results.length)],
    ['Precision', tp + fp ? number(tp / (tp + fp)) : 'Không xác định'],
    ['Recall', number(tp / (tp + fn))],
    ['F₁', number((2 * tp) / (2 * tp + fp + fn))],
  ]
  return (
    <div className="ml-try">
      <label>
        <strong>Thử thay đổi ngưỡng t = {number(threshold)}</strong>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={value}
          aria-label="Ngưỡng phân loại"
          aria-valuetext={number(threshold)}
          onChange={(e) => setValue(e.currentTarget.valueAsNumber)}
        />
      </label>
      <div className="ml-presets">
        {[50, 80].map((n) => (
          <button key={n} type="button" aria-pressed={value === n} onClick={() => setValue(n)}>
            t = {number(n / 100, 1)}
          </button>
        ))}
      </div>
      <div className="ml-samples">
        {results.map((r, i) => (
          <div key={i} className={r.startsWith('T') ? 'correct' : 'incorrect'}>
            <b>P{i + 1}</b>
            <span>{number(samples[i].probability, 4)}</span>
            <strong>{r}</strong>
          </div>
        ))}
      </div>
      <dl aria-live="polite">
        {scores.map(([label, score]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{score}</dd>
          </div>
        ))}
      </dl>
      <small>
        {tp + fp
          ? 'Mỗi ô cho biết xác suất và cách phân loại mẫu ở ngưỡng đã chọn.'
          : 'Không mẫu nào được dự đoán là 1, nên mẫu số của Precision bằng 0.'}
      </small>
    </div>
  )
}

function Margin() {
  // One unit is 48 pixels on both axes.
  const points: [string, number, number][] = [
    ['A', 1, 1],
    ['B', 0, 1],
    ['C', 1, 0],
    ['D', 2, 2],
    ['E', 3, 2],
    ['F', 2, 3],
  ]
  return (
    <figure className="ml-diagram ml-margin">
      <svg
        viewBox="0 0 268 244"
        role="img"
        aria-label="A và D nằm trên hai biên, đoạn AD vuông góc với đường phân cách."
      >
        <path
          d="M34 19H226V211H34Z M82 19V211 M130 19V211 M178 19V211 M34 67H226 M34 115H226 M34 163H226"
          className="grid"
        />
        <path d="M34 19L226 211H130L34 115Z" fill="var(--u-blue)" opacity=".09" />
        <path d="M34 19V211H230" className="axis" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <text x={34 + 48 * i} y={232}>
              {i}
            </text>
            {i > 0 && (
              <text x={18} y={216 - 48 * i}>
                {i}
              </text>
            )}
          </g>
        ))}
        <text x="249" y="215">
          x₁
        </text>
        <text x="44" y="14">
          x₂
        </text>
        <g stroke="var(--u-blue)" fill="none" strokeWidth="1.8">
          <path d="M34 115L130 211 M34 19L226 211" strokeDasharray="5 4" />
          <path d="M34 67L178 211" />
        </g>
        <path d="M82 163L130 115" stroke="currentColor" strokeWidth="2" />
        {points.map(([label, x, y], i) => (
          <g key={label} transform={`translate(${34 + 48 * x} ${211 - 48 * y})`}>
            {i < 3 ? (
              <circle r="4.5" fill="currentColor" />
            ) : (
              <rect x="-4" y="-4" width="8" height="8" fill="var(--u-blue)" />
            )}
            <text x={label === 'A' || label === 'C' ? -13 : 13} y={label === 'A' ? 12 : -8}>
              {label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        Đường xanh liền là đường phân cách. Hai đường nét đứt đi qua A và D. Đoạn AD cho biết độ
        rộng dải biên.
      </figcaption>
    </figure>
  )
}

function Clusters() {
  return (
    <figure className="ml-diagram">
      <svg
        viewBox="0 0 344 156"
        role="img"
        aria-label="Lần đầu, điểm 25 ở riêng. Lần sau, điểm 25 cùng cụm với 8, 9, 10 và kéo tâm đến 13."
      >
        {[
          { centers: [5.5, 25], split: 15.25, sse: '77,5' },
          { centers: [2, 13], split: 7.5, sse: '196' },
        ].map(({ centers, split, sse }, i) => (
          <g key={i} transform={`translate(0 ${44 + 78 * i})`}>
            <text x="201" y="-27" fontWeight="bold">
              Lần {i + 1} · SSE = {sse}
            </text>
            <path d="M14 0H330" className="axis" />
            {[1, 2, 3, 8, 9, 10, 25].map((n) => (
              <g key={n} transform={`translate(${13 + 12 * n} 0)`}>
                {n < split ? (
                  <circle r="4" fill="currentColor" />
                ) : (
                  <rect x="-4" y="-4" width="8" height="8" fill="var(--u-blue)" />
                )}
                <text y="20" fontSize="12">
                  {n}
                </text>
              </g>
            ))}
            {centers.map((n) => (
              <g key={n} transform={`translate(${13 + 12 * n} 0)`}>
                <path d="M-4 -12L0 -6L4 -12Z" fill="currentColor" />
                <text y="-16">{String(n).replace('.', ',')}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <figcaption>Chấm tròn và ô vuông biểu thị hai cụm. Tam giác đánh dấu tâm mỗi cụm.</figcaption>
    </figure>
  )
}

function Network() {
  return (
    <figure className="ml-diagram">
      <svg
        viewBox="0 0 344 154"
        role="img"
        aria-label="x₁ và x₂ đều nối đến hai nút sigmoid. h₁ được cộng và h₂ bị trừ ở đầu ra."
      >
        <g className="axis" strokeWidth="1.6">
          <path d="M55 39H127 M55 39L127 115 M193 39L263 77 M193 115L263 77" />
          <path d="M55 115H127 M55 115L127 39" strokeDasharray="4 4" />
        </g>
        {['x₁ = 1', 'x₂ = 0', 'h₁', 'h₂', 'ŷ'].map((label, i) => (
          <g
            key={label}
            transform={`translate(${[30, 30, 160, 160, 301][i]} ${[39, 115, 39, 115, 77][i]})`}
          >
            <rect x="-29" y="-16" width="58" height="32" rx="8" fill="var(--u-pale,#ecf3ff)" />
            <text y="5" fontSize="16" fontWeight="bold">
              {label}
            </text>
          </g>
        ))}
        <g fill="currentColor">
          <path d="M124 35L131 39L124 43 M124 111L131 115L124 119 M262 73L271 77L262 81" />
        </g>
        <text x="160" y="14">
          Sigmoid
        </text>
        <text x="160" y="148">
          Sigmoid
        </text>
        <text x="234" y="40">
          v₁ = 1
        </text>
        <text x="234" y="123">
          v₂ = −1
        </text>
      </svg>
      <figcaption>
        Hai đường nét đứt xuất phát từ x₂ = 0. Với mẫu này, cả hai đóng góp bằng 0 vào tổng của các
        nút ẩn.
      </figcaption>
    </figure>
  )
}

function DecisionTree() {
  return (
    <figure className="ml-diagram ml-tree">
      <strong>Số giờ học ≤ 3,5?</strong>
      <div>
        <span>
          ↙ Có<b>Rớt</b>3/3 rớt
        </span>
        <span>
          Không ↘<b>Đậu</b>4/5 đậu
        </span>
      </div>
    </figure>
  )
}

export const illustrations = new Map([
  ['!threshold', Threshold],
  ['!margin', Margin],
  ['!tree', DecisionTree],
  ['!clusters', Clusters],
  ['!network', Network],
])
