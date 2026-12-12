import { formatINR, plural } from '../products.js'

export default function ProductCard({ product, qty, cap, onOpen, onAdd }) {
  const isRising = product.brandType === 'rising'
  const tint = isRising ? '#eaf8ec' : '#eef4fd'
  const added = qty > 0
  const setNote = product.mrp
    ? (product.moq > 1 ? `Carton of ${product.moq} · ` : '') + `MRP ${formatINR(product.mrp)}`
    : `Set of ${product.moq}`
  const addLabel =
    (added ? 'Add another set of ' : 'Add a set of ') +
    plural(product.moq, product.unit) +
    ': ' +
    product.brand +
    ' ' +
    product.name +
    (qty >= cap ? ' (maximum reached)' : '')

  return (
    <article className="tdz-card">
      <button type="button" className="tdz-card-media" style={{ background: tint }} aria-label={'View ' + product.brand + ' ' + product.name} onClick={onOpen}>
        {product.image ? (
          <img src={product.image} alt={product.brand + ' ' + product.name} loading="lazy" />
        ) : (
          <span className="tdz-noimg-label">{product.brand}</span>
        )}
      </button>
      <div className="tdz-card-body">
        <span className="tdz-card-brand">{product.brand}</span>
        <span className="tdz-card-name">{product.name}</span>
        <span className="tdz-card-setnote mono">{setNote}</span>
        <div className="tdz-card-footer">
          <span className="tdz-card-price mono">{formatINR(product.price)} / {product.unit}</span>
          <button
            type="button"
            className={'tdz-add-btn' + (added ? ' tdz-add-btn--added' : '')}
            aria-label={addLabel}
            onClick={onAdd}
          >
            {added ? (
              <span className="tdz-add-qty">{qty}</span>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M8 3v10M3 8h10" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
