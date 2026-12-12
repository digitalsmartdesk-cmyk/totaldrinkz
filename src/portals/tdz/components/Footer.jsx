import { CATEGORIES } from '../products.js'
import { SHORT_LABELS } from './CategoryBar.jsx'

export default function Footer({ onSeeFast, onSeeRising, onGoCart, onSelectCategory }) {
  return (
    <footer className="tdz-footer">
      <div className="tdz-footer-brand">
        <span className="tdz-footer-brand-name">Total Drinkz</span>
        <span className="tdz-footer-tagline">
          B2B beverage wholesaler.
          <br />
          Beverages. Wholesale. Delivered.
        </span>
      </div>
      <div className="tdz-footer-col">
        <span className="tdz-footer-col-title">Shop</span>
        <button type="button" className="tdz-footer-link" onClick={onSeeFast}>
          Fast Moving
        </button>
        <button type="button" className="tdz-footer-link" onClick={onSeeRising}>
          Rising Brands
        </button>
        <button type="button" className="tdz-footer-link" onClick={onGoCart}>
          Your cart
        </button>
      </div>
      <div className="tdz-footer-col">
        <span className="tdz-footer-col-title">Categories</span>
        <button type="button" className="tdz-footer-link" onClick={() => onSelectCategory('All')}>
          All
        </button>
        {CATEGORIES.map((c) => (
          <button type="button" className="tdz-footer-link" key={c} onClick={() => onSelectCategory(c)}>
            {SHORT_LABELS[c]}
          </button>
        ))}
      </div>
    </footer>
  )
}
