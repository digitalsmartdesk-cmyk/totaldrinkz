import { formatINR, plural, maxSetsFor } from '../products.js'

export default function ProductDetailPage({ product, sets, onIncSets, onDecSets, flash, inCart, cartSummary, onAddDetail, onGoShop, onGoCart, onSeeRising }) {
  const isRising = product.brandType === 'rising'
  const tint = isRising ? '#eaf8ec' : '#eef4fd'
  const ink = isRising ? '#2f7a4a' : '#3d63a3'
  const chipBg = isRising ? '#d6f2da' : '#dbe7fa'
  const mx = maxSetsFor(product)
  const units = sets * product.moq

  const nudge = isRising
    ? `Counts towards your Rising Brands share. Current discount: ${cartSummary.tier.pct.toFixed(1)}% (Rising = ${cartSummary.pct.toFixed(1)}% of cart).`
    : 'Add a Rising Brand to unlock a cart-wide discount.'

  const addText = flash ? 'Added to cart' : inCart ? 'Update cart' : 'Add to cart'

  return (
    <section className="tdz-product-page">
      <button type="button" className="tdz-link-btn" style={{ textTransform: 'uppercase', letterSpacing: '.08em', fontSize: '13px' }} onClick={onGoShop}>
        ← Back to catalogue
      </button>
      <div className="tdz-product-layout">
        <div className="tdz-product-media" style={{ background: tint }}>
          {product.image ? (
            <img src={product.image} alt={product.brand + ' ' + product.name} loading="lazy" />
          ) : (
            <span className="tdz-noimg-label" style={{ fontSize: 56, color: ink }}>
              {product.brand}
            </span>
          )}
        </div>
        <div className="tdz-product-info">
          <div className="tdz-product-head">
            <span className="tdz-product-chip" style={{ background: chipBg }}>
              <span className="tdz-product-chip-dot" style={{ background: ink }} />
              {isRising ? 'Rising' : 'Fast Moving'}
            </span>
            <span className="tdz-product-brandcat">
              {product.brand} · {product.category}
            </span>
            <h1 className="tdz-product-title">{product.name}</h1>
            <span className="tdz-product-price mono">
              {formatINR(product.price)} / {product.unit}
            </span>
            {product.desc && <p className="tdz-product-desc">{product.desc}</p>}
          </div>
          <div className="tdz-stepper-card">
            <div className="tdz-stepper-card-head">
              <span className="tdz-stepper-card-head-label">Number of sets</span>
              <span className="tdz-stepper-card-note">Minimum order {plural(product.moq, product.unit)}</span>
            </div>
            <div className="tdz-stepper-row">
              <div className="tdz-stepper">
                <button type="button" className="tdz-stepper-btn" aria-label="One set fewer" disabled={sets <= 1} onClick={onDecSets}>
                  −
                </button>
                <span className="tdz-stepper-value">{sets}</span>
                <button type="button" className="tdz-stepper-btn" aria-label="One set more" disabled={sets >= mx} onClick={onIncSets}>
                  +
                </button>
              </div>
              <span className="tdz-stepper-units">= {plural(units, product.unit)}</span>
            </div>
            {sets >= mx && <span className="tdz-max-note">Maximum {mx} sets for this item</span>}
            <div className="tdz-stepper-total">
              <span className="tdz-stepper-total-label">Total</span>
              <span className="tdz-stepper-total-value">{formatINR(product.price * units)}</span>
            </div>
          </div>
          <div className="tdz-nudge">
            <span>{nudge}</span>
            {!isRising && (
              <button type="button" className="tdz-nudge-link" onClick={onSeeRising}>
                Browse Rising Brands
              </button>
            )}
          </div>
          <div className="tdz-product-actions">
            <button type="button" className="tdz-btn-primary" onClick={onAddDetail}>
              {addText}
            </button>
            {inCart && (
              <button type="button" className="tdz-btn-secondary" onClick={onGoCart}>
                View cart
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
