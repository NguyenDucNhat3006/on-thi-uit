import './problem.css'

function Fraction({ top, bottom }: { top: string; bottom: string }) {
  return (
    <span className="ml-frac" role="math" aria-label={`(${top}) / (${bottom})`}>
      <span>{top}</span>
      <span>{bottom}</span>
    </span>
  )
}

function Sum({ from = 'i = 1', to = 'N' }: { from?: string; to?: string }) {
  return (
    <span className="ml-sum">
      <sup>{to}</sup>∑<sub>{from}</sub>
    </span>
  )
}

// Keep each expression together when the set wraps onto several lines on a phone.
const groups = [
  <>
    <span>
      w₁ = <Fraction top="∑ᵢ (xᵢ − x̄)(yᵢ − ȳ)" bottom="∑ᵢ (xᵢ − x̄)²" />
    </span>
    <span>w₀ = ȳ − w₁x̄</span>
    <span>
      R² = 1 − <Fraction top="∑ᵢ (yᵢ − ŷᵢ)²" bottom="∑ᵢ (yᵢ − ȳ)²" />
    </span>
  </>,
  <>
    <span>
      J(w) = <Fraction top="1" bottom="2N" /> <Sum /> (wxᵢ − yᵢ)²
    </span>
    <span>
      <Fraction top="dJ" bottom="dw" /> = <Fraction top="1" bottom="N" /> <Sum /> (wxᵢ − yᵢ)xᵢ
    </span>
  </>,
  <>
    <span>
      Precision = <Fraction top="TP" bottom="TP + FP" />
    </span>
    <span>
      Recall = <Fraction top="TP" bottom="TP + FN" />
    </span>
    <span>
      F₁ = <Fraction top="2 · Precision · Recall" bottom="Precision + Recall" />
    </span>
  </>,
  <span>
    J(w) = −<Fraction top="1" bottom="N" /> <Sum /> [yᵢ log h(xᵢ) + (1 − yᵢ) log(1 − h(xᵢ))]
  </span>,
  <>
    <span>f(x) = wᵀx + b</span>
    <span>yᵢ f(xᵢ) ≥ 1</span>
    <span>
      margin = <Fraction top="2" bottom="‖w‖" />
    </span>
  </>,
  <span>
    min<sub>w, b</sub> <Fraction top="1" bottom="2" />
    ‖w‖² + C ∑ᵢ max(0, 1 − yᵢ f(xᵢ))
  </span>,
  <>
    <span>Entropy(S) = −∑ₖ pₖ log₂ pₖ</span>
    <span>Gini(S) = 1 − ∑ₖ pₖ²</span>
    <span>
      IG = Entropy(S) − ∑ᵥ <Fraction top="|Sᵥ|" bottom="|S|" /> Entropy(Sᵥ)
    </span>
  </>,
  <span>
    SSE = <Sum from="k = 1" to="K" /> <Sum from="x ∈ Cₖ" to="" /> (x − cₖ)²
  </span>,
  <>
    <span>
      d<sub>Euclid</sub>(p, q) = √[(p₁ − q₁)² + (p₂ − q₂)²]
    </span>
    <span>
      d<sub>Manhattan</sub>(p, q) = |p₁ − q₁| + |p₂ − q₂|
    </span>
  </>,
  <>
    <span>
      σ(z) = <Fraction top="1" bottom="1 + e⁻ᶻ" />
    </span>
    <span>σ′(z) = σ(z)(1 − σ(z))</span>
    <span>
      L = <Fraction top="1" bottom="2" />
      (ŷ − y)²
    </span>
  </>,
]
export function Formulas({ index, english }: { index: number; english: boolean }) {
  return (
    <div className="ml-reference">
      <div className="tag">{english ? 'Given formulas' : 'Công thức trong đề'}</div>
      <div className="ml-equations">{groups[index]}</div>
    </div>
  )
}
