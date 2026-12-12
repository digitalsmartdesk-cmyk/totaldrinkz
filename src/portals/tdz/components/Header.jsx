export default function Header({ search, onSearchChange, onGoShop, onGoCart, cartCount }) {
  return (
    <header className="tdz-header">
      <button type="button" className="tdz-logo-btn" onClick={onGoShop} aria-label="Total Drinkz, home">
        <img src="/uploads/logo-tdz-new.png" alt="Total Drinkz: Beverages. Wholesale. Delivered." />
      </button>
      <label className="tdz-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search SKUs, brands"
          aria-label="Search SKUs, brands"
        />
      </label>
      <button type="button" className="tdz-cart-btn" onClick={onGoCart}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 4h2.5l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 8H6.2" />
          <circle cx="9.5" cy="19.5" r="1.3" />
          <circle cx="17" cy="19.5" r="1.3" />
        </svg>
        Cart <span className="tdz-cart-badge">{cartCount}</span>
      </button>
    </header>
  )
}
