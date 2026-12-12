import { formatINR, plural } from '../products.js'

const FIELD_DEFS = [
  { key: 'name', label: 'Business name', req: true },
  { key: 'contact', label: 'Contact person', req: true },
  { key: 'phone', label: 'Phone', req: true },
  { key: 'address', label: 'Delivery address', req: true, multi: true },
  { key: 'gstin', label: 'GSTIN', req: false },
  { key: 'notes', label: 'Order notes', req: false, multi: true },
]

export default function CheckoutPage({ form, onFieldChange, tried, cartLines, summary, onPlaceOrder, onBackToCart }) {
  const fieldHasError = (f) => tried && f.req && !form[f.key].trim()
  const formHasError = FIELD_DEFS.some(fieldHasError)

  return (
    <section className="tdz-checkout-page">
      <h1 className="tdz-page-title">Delivery details</h1>
      <div className="tdz-checkout-layout">
        <div className="tdz-checkout-form">
          {FIELD_DEFS.map((f) => {
            const err = fieldHasError(f)
            return (
              <label className={'tdz-field' + (err ? ' tdz-field--error' : '')} key={f.key}>
                <span>
                  {f.label}
                  {f.req ? ' *' : ''}
                </span>
                {f.multi ? (
                  <textarea rows={3} value={form[f.key]} onChange={(e) => onFieldChange(f.key, e.target.value)} />
                ) : (
                  <input type="text" value={form[f.key]} onChange={(e) => onFieldChange(f.key, e.target.value)} />
                )}
                {err && <span className="tdz-field-error">Required</span>}
              </label>
            )
          })}
        </div>
        <div className="tdz-checkout-summary">
          <span className="tdz-checkout-summary-label">Your order</span>
          {cartLines.map((l) => (
            <div className="tdz-summary-line" key={l.id}>
              <span>
                {plural(l.qty, l.unit)} · {l.brand} {l.name}
              </span>
              <span>{formatINR(l.lineTotal)}</span>
            </div>
          ))}
          <div className="tdz-hr" />
          <div className="tdz-summary-line" style={{ fontSize: '14px' }}>
            <span>Subtotal</span>
            <span>{formatINR(summary.subtotal)}</span>
          </div>
          <div className="tdz-summary-line" style={{ fontSize: '14px', color: '#2f7a4a' }}>
            <span>Discount ({summary.tier.pct.toFixed(1)}%)</span>
            <span>−{formatINR(summary.discount)}</span>
          </div>
          <div className="tdz-summary-line" style={{ fontSize: '18px', fontWeight: 700 }}>
            <span>Total</span>
            <span>{formatINR(summary.total)}</span>
          </div>
          {formHasError && <span className="tdz-form-error">Fill in the required fields.</span>}
          <button type="button" className="tdz-btn-primary" style={{ marginTop: '6px', minHeight: '52px' }} onClick={onPlaceOrder}>
            Place order
          </button>
          <button type="button" className="tdz-link-btn" onClick={onBackToCart}>
            Back to cart
          </button>
        </div>
      </div>
    </section>
  )
}
