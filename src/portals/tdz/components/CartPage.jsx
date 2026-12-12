import { formatINR, plural, maxSetsFor } from '../products.js'

function Chip({ isRising }) {
  const bg = isRising ? '#d6f2da' : '#dbe7fa'
  const dot = isRising ? '#2f7a4a' : '#3d63a3'
  return (
    <span className="tdz-chip" style={{ background: bg }}>
      <span className="tdz-chip-dot" style={{ background: dot }} />
      {isRising ? 'Rising' : 'Fast Moving'}
    </span>
  )
}

export default function CartPage({ cartLines, summary, infoOpen, onToggleInfo, onInc, onDec, onRemove, onGoShop, onGoCheckout }) {
  if (cartLines.length === 0) {
    return (
      <section className="tdz-cart-page">
        <h1 className="tdz-page-title">Your order</h1>
        <div className="tdz-cart-empty">
          <span style={{ fontSize: 16, fontWeight: 600 }}>Your cart is empty.</span>
          <button type="button" className="tdz-btn-primary" onClick={onGoShop}>
            Browse products
          </button>
        </div>
      </section>
    )
  }

  const pctLabel = summary.pct.toFixed(1) + '%'
  const tierLabel = summary.tier.pct.toFixed(1) + '%'
  const meterWidth = (Math.min(summary.pct, 50) / 50) * 100 + '%'
  const nextMsg = summary.next
    ? `Add ${formatINR(summary.next.amountNeeded)} more of Rising Brands to reach ${summary.next.nextPct.toFixed(1)}% off.`
    : 'You have reached the maximum 1.5% discount.'

  return (
    <section className="tdz-cart-page">
      <h1 className="tdz-page-title">Your order</h1>
      <div className="tdz-cart-layout">
        <div className="tdz-cart-lines">
          {cartLines.map((l) => {
            const isRising = l.brandType === 'rising'
            const tint = isRising ? '#eaf8ec' : '#eef4fd'
            const cap = maxSetsFor(l) * l.moq
            return (
              <div className="tdz-cart-line" key={l.id}>
                <div className="tdz-line-thumb" style={{ background: tint }}>
                  {l.image ? <img src={l.image} alt="" /> : <span className="tdz-line-noimg">{l.brand}</span>}
                </div>
                <div className="tdz-line-info">
                  <Chip isRising={isRising} />
                  <span className="tdz-line-brand">{l.brand}</span>
                  <span className="tdz-line-name">{l.name}</span>
                  <span className="tdz-line-unit mono">
                    {formatINR(l.price)} / {l.unit} · Sets of {l.moq} · max {cap}
                  </span>
                </div>
                <div className="tdz-stepper">
                  <button type="button" className="tdz-stepper-btn" aria-label="Remove one set" disabled={l.qty <= l.moq} onClick={() => onDec(l.id)}>
                    −
                  </button>
                  <span className="tdz-stepper-value">{plural(l.qty, l.unit)}</span>
                  <button type="button" className="tdz-stepper-btn" aria-label="Add one set" disabled={l.qty >= cap} onClick={() => onInc(l.id)}>
                    +
                  </button>
                </div>
                <span className="tdz-line-total mono">{formatINR(l.lineTotal)}</span>
                <button type="button" className="tdz-line-remove" onClick={() => onRemove(l.id)}>
                  Remove
                </button>
              </div>
            )
          })}
        </div>
        <div className="tdz-cart-side">
          <div className="tdz-panel">
            <div className="tdz-meter-head">
              <span className="tdz-meter-head-label">Rising Brands share</span>
              <span className="tdz-meter-head-pct mono">{pctLabel}</span>
            </div>
            <div className="tdz-meter-track">
              <div className="tdz-meter-fill" style={{ width: meterWidth }} />
              <div className="tdz-meter-marker" style={{ left: '20%' }} />
              <div className="tdz-meter-marker" style={{ left: '40%' }} />
              <div className="tdz-meter-marker" style={{ left: '80%' }} />
            </div>
            <div className="tdz-meter-labels">
              <span style={{ left: '20%' }}>10%</span>
              <span style={{ left: '40%' }}>20%</span>
              <span style={{ left: '80%' }}>40%</span>
            </div>
            <div className="tdz-meter-next">{nextMsg}</div>
          </div>
          <div className="tdz-discount-card">
            <div className="tdz-discount-head">
              <span className="tdz-discount-head-label">Current discount</span>
              <button type="button" className="tdz-discount-info-btn" aria-label="Discount tiers" onClick={onToggleInfo}>
                i
              </button>
            </div>
            <div className="tdz-discount-value-row">
              <span className="tdz-discount-value mono">{tierLabel}</span>
              <span className="tdz-discount-sub">Rising Brands = {pctLabel} of order</span>
            </div>
            {infoOpen && (
              <div className="tdz-discount-tiers">
                <span className="tdz-discount-tiers-title">Cart discount tiers</span>
                <div className="tdz-tier-row">
                  <span>Under 10%</span>
                  <span>0%</span>
                </div>
                <div className="tdz-tier-row">
                  <span>10% – 19.9%</span>
                  <span>0.5%</span>
                </div>
                <div className="tdz-tier-row">
                  <span>20% – 39.9%</span>
                  <span>1.0%</span>
                </div>
                <div className="tdz-tier-row">
                  <span>40% and above</span>
                  <span>1.5%</span>
                </div>
              </div>
            )}
          </div>
          <div className="tdz-panel tdz-totals-card">
            <div className="tdz-totals-row">
              <span>Subtotal</span>
              <span className="mono">{formatINR(summary.subtotal)}</span>
            </div>
            <div className="tdz-totals-row tdz-totals-row--discount">
              <span>Discount</span>
              <span className="mono">−{formatINR(summary.discount)}</span>
            </div>
            <div className="tdz-hr" />
            <div className="tdz-totals-row tdz-totals-row--total">
              <span>Total</span>
              <span className="mono">{formatINR(summary.total)}</span>
            </div>
            <button type="button" className="tdz-btn-primary" style={{ marginTop: '8px', minHeight: '52px' }} onClick={onGoCheckout}>
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
