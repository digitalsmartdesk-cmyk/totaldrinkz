import { PRODUCTS, CATEGORIES } from '../products.js'

const TIER_CHIPS = [
  { lab: 'Under 10%', pct: '0%' },
  { lab: '10% and up', pct: '0.5%' },
  { lab: '20% and up', pct: '1%' },
  { lab: '40% and up', pct: '1.5%' },
]

const CATEGORY_TILES = [
  { full: 'Health & Malt Drinks', image: '/uploads/Lite/900002.jpg', tint: '#e4ecfb' },
  { full: 'Fruit Juices & Nectars', image: '/uploads/Lite/900013.jpg', tint: '#fdeedd' },
  { full: 'Energy Drinks', image: '/uploads/Lite/900022.jpg', tint: '#e2f5e8' },
  { full: 'Tea & Coffee', image: '/uploads/lots/BEV-001.webp', tint: '#f3ece2' },
  { full: 'Soft Drinks & Water', image: '/uploads/lots/BEV-011.webp', tint: '#fbe4e4' },
]

export default function Hero({ onSeeFast, onSeeRising, onSelectCategory }) {
  return (
    <div className="tdz-hero-wrap">
      <section className="tdz-hero">
        <div className="tdz-hero-copy">
          <span className="tdz-hero-badge">Rising Brands offer</span>
          <h1 className="tdz-hero-title">
            Fill your shelves.
            <br />
            Save up to 1.5%.
          </h1>
          <p className="tdz-hero-text">Add Rising Brands to your cart. From 10% of the order value, every order earns a discount.</p>
          <div className="tdz-tier-chips">
            {TIER_CHIPS.map((t) => (
              <div className="tdz-tier-chip" key={t.lab}>
                <span className="tdz-tier-chip-label mono">{t.lab}</span>
                <span className="tdz-tier-chip-value mono">{t.pct}</span>
              </div>
            ))}
          </div>
          <div className="tdz-hero-ctas">
            <button type="button" className="tdz-btn-primary" onClick={onSeeFast}>
              Shop Fast Moving
            </button>
            <button type="button" className="tdz-btn-secondary" onClick={onSeeRising}>
              See Rising Brands
            </button>
          </div>
        </div>
        <div className="tdz-hero-photos">
          <div className="tdz-hero-photo">
            <img src="/uploads/Lite/900003.jpg" alt="Horlicks Classic Malt jar" />
          </div>
          <div className="tdz-hero-photo tdz-hero-photo--raised">
            <img src="/uploads/Lite/900013.jpg" alt="Real Mixed Fruit Juice carton" />
          </div>
          <div className="tdz-hero-photo">
            <img src="/uploads/Lite/900022.jpg" alt="Red Bull case of 24" />
          </div>
        </div>
      </section>
      <div className="tdz-cat-tiles">
        {CATEGORY_TILES.map((c) => {
          const count = PRODUCTS.filter((p) => p.category === c.full).length
          return (
            <button type="button" key={c.full} className="tdz-cat-tile" style={{ background: c.tint }} aria-label={'Shop ' + c.full} onClick={() => onSelectCategory(c.full)}>
              <span className="tdz-cat-tile-copy">
                <span className="tdz-cat-tile-title">{c.full}</span>
                <span className="tdz-cat-tile-count mono">{count} products →</span>
              </span>
              <span className="tdz-cat-tile-photo">
                <img src={c.image} alt="" />
              </span>
            </button>
          )
        })}
      </div>
      <div className="tdz-info-chips">
        <span className="tdz-info-chip">Sold in sets · minimum shown on every product</span>
        <span className="tdz-info-chip">{PRODUCTS.length} products · {CATEGORIES.length} categories</span>
        <span className="tdz-info-chip">Beverages. Wholesale. Delivered.</span>
      </div>
    </div>
  )
}
