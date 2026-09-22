import { useState, useCallback, useRef, useEffect } from 'react'

function computeMaxSets(price) {
  if (price < 100) return 15
  if (price < 300) return 10
  if (price < 700) return 8
  return 6
}

function usePortalState() {
  const [view, setView] = useState('catalog')
  const [productId, setProductId] = useState(null)
  const [cart, setCart] = useState({})
  const [detailSets, setDetailSets] = useState(1)
  const [detailSetsDraft, setDetailSetsDraft] = useState(null)
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterBrandType, setFilterBrandType] = useState('all')
  const [filterSort, setFilterSort] = useState('default')
  const [search, setSearch] = useState('')
  const [infoOpenDetail, setInfoOpenDetail] = useState(false)
  const [infoOpenCart, setInfoOpenCart] = useState(false)
  const [addedFlash, setAddedFlash] = useState(false)

  const goCatalog = useCallback(() => {
    setView('catalog')
    setProductId(null)
    setInfoOpenDetail(false)
  }, [])

  const goProduct = useCallback((id) => {
    setProductId(id)
    setDetailSets(1)
    setDetailSetsDraft(null)
    setAddedFlash(false)
    setInfoOpenDetail(false)
    setView('product')
  }, [])

  const goCart = useCallback(() => {
    setView('cart')
    setInfoOpenCart(false)
  }, [])

  return {
    view, productId, cart, setCart,
    detailSets, setDetailSets,
    detailSetsDraft, setDetailSetsDraft,
    filterCategory, setFilterCategory,
    filterBrandType, setFilterBrandType,
    filterSort, setFilterSort,
    search, setSearch,
    infoOpenDetail, setInfoOpenDetail,
    infoOpenCart, setInfoOpenCart,
    addedFlash, setAddedFlash,
    goCatalog, goProduct, goCart,
  }
}

// ─── Tier popover ────────────────────────────────────────────────────────────
function TierPopover({ tiers, formatINR, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  return (
    <div ref={ref} style={{
      position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 10,
      background: '#fff', borderRadius: 6, padding: '16px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12)', width: 280,
    }}>
      <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 10, color: '#0c1a35' }}>
        Discount Tiers (Upcoming-Brand Share)
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '4px 6px', color: '#6b7d9a', fontWeight: 600 }}>Share</th>
            <th style={{ textAlign: 'right', padding: '4px 6px', color: '#6b7d9a', fontWeight: 600 }}>Discount</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t, i) => {
            const prev = tiers[i - 1]
            const label = i === 0
              ? `< ${t.max}%`
              : i === tiers.length - 1
                ? `≥ ${prev.max}%`
                : `${prev.max}% – ${t.max}%`
            return (
              <tr key={i} style={{ borderTop: '1px solid #f0f0f0' }}>
                <td style={{ padding: '5px 6px', color: '#3d5278' }}>{label}</td>
                <td style={{ padding: '5px 6px', textAlign: 'right', fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, color: '#0c1a35' }}>
                  {t.pct}%
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({ config, cartCount, search, setSearch, goCatalog, goCart }) {
  const { tokens, logoSrc, logoAlt, logoText } = config
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: tokens.headerBg,
      boxShadow: '0 2px 12px rgba(14,45,110,0.25)',
      padding: '10px 32px',
      display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
    }}>
      <div onClick={goCatalog} style={{ cursor: 'pointer', flex: '0 0 auto' }}>
        {logoSrc
          ? <img src={logoSrc} alt={logoAlt} style={{ height: 52, width: 'auto', display: 'block' }}
              onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }} />
          : null}
        <span style={{
          display: logoSrc ? 'none' : 'block',
          color: '#fff', fontWeight: 800, fontSize: 20, letterSpacing: -0.5,
        }}>{logoText}</span>
      </div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search SKUs, brands…"
        style={{
          flex: 1, minWidth: 200,
          padding: '9px 14px',
          border: `1px solid ${tokens.inputBorder}`,
          background: tokens.inputBg,
          color: '#fff',
          borderRadius: 4, fontSize: 14, outline: 'none',
        }}
      />
      <button
        onClick={goCart}
        style={{
          position: 'relative', display: 'flex', alignItems: 'center', gap: 8,
          padding: '9px 16px',
          background: tokens.cartBtnBg, color: '#fff',
          border: 'none', borderRadius: 4,
          fontWeight: 700, fontSize: 13, cursor: 'pointer', flex: '0 0 auto',
        }}
      >
        Cart
        <span style={{
          background: tokens.cartBadgeBg, color: tokens.cartBadgeText,
          borderRadius: 10, padding: '1px 7px',
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, fontWeight: 700,
        }}>{cartCount}</span>
      </button>
    </header>
  )
}

// ─── Category nav ────────────────────────────────────────────────────────────
function CategoryNav({ config, filterCategory, setFilterCategory }) {
  const { tokens, categories } = config
  const tabs = ['All', ...categories]
  return (
    <div style={{
      display: 'flex', gap: 8, padding: '10px 32px', flexWrap: 'wrap',
      background: tokens.categoryBarBg,
      borderBottom: `2px solid ${tokens.categoryBarBorder}`,
    }}>
      {tabs.map(cat => {
        const active = filterCategory === cat
        return (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            style={{
              padding: '7px 16px', border: 'none', borderRadius: 20,
              fontSize: 12.5, fontWeight: 700, cursor: 'pointer',
              background: active ? tokens.accent : 'rgba(255,255,255,0.12)',
              color: active ? '#fff' : '#c8daee',
            }}
          >{cat}</button>
        )
      })}
    </div>
  )
}

// ─── Product card ─────────────────────────────────────────────────────────────
function ProductCard({ product, tokens, formatINR, onClick }) {
  const [imgFailed, setImgFailed] = useState(false)
  const isUpcoming = product.brandType === 'upcoming'
  const hasImage = !!product.image && !imgFailed

  return (
    <div
      onClick={onClick}
      style={{
        cursor: 'pointer', background: tokens.cardBg,
        border: `1px solid ${tokens.cardBorder}`,
        borderRadius: 6, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'box-shadow 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,45,110,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{
        aspectRatio: '1', background: '#f8fafd',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', position: 'relative',
      }}>
        {hasImage
          ? <img src={product.image} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImgFailed(true)} />
          : <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `repeating-linear-gradient(45deg,${tokens.comingSoonStripe1},${tokens.comingSoonStripe1} 10px,${tokens.comingSoonStripe2} 10px,${tokens.comingSoonStripe2} 20px)`,
            }}>
              <div style={{ textAlign: 'center', padding: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🚀</div>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: tokens.comingSoonText, fontWeight: 700, letterSpacing: '0.04em' }}>COMING SOON</span>
              </div>
            </div>}
        <div style={{
          position: 'absolute', top: 8, left: 8,
          fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase',
          padding: '3px 8px', borderRadius: 3,
          background: isUpcoming ? tokens.upcomingBadgeBg : tokens.establishedBadgeBg,
          color: isUpcoming ? tokens.upcomingBadgeText : tokens.establishedBadgeText,
        }}>
          {isUpcoming ? 'Upcoming' : 'Established'}
        </div>
      </div>
      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
        <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.03em', color: tokens.mutedText, fontWeight: 600 }}>{product.brand}</span>
        <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, color: tokens.bodyText }}>{product.name}</span>
        {isUpcoming && (
          <span style={{
            fontSize: 10.5, color: tokens.upcomingBadgeText,
            background: tokens.upcomingBadgeBg, padding: '3px 8px',
            borderRadius: 3, width: 'fit-content', marginTop: 2,
          }}>Adds to cart discount</span>
        )}
        <span style={{
          marginTop: 'auto', paddingTop: 6,
          fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: 15, color: tokens.primary,
        }}>{formatINR(product.price)}</span>
      </div>
    </div>
  )
}

// ─── Catalogue view ───────────────────────────────────────────────────────────
function CatalogView({ config, state }) {
  const { tokens, products, categories, formatINR } = config
  const { filterCategory, setFilterCategory, filterBrandType, setFilterBrandType, filterSort, setFilterSort, search, goProduct } = state

  let filtered = products.filter(p => {
    if (filterCategory !== 'All' && p.category !== filterCategory) return false
    if (filterBrandType !== 'all' && p.brandType !== filterBrandType) return false
    if (search) {
      const q = search.toLowerCase()
      if (!(p.brand + ' ' + p.name).toLowerCase().includes(q)) return false
    }
    return true
  })

  if (filterSort === 'priceAsc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  else if (filterSort === 'priceDesc') filtered = [...filtered].sort((a, b) => b.price - a.price)

  const brandTypeTabs = [
    { key: 'all', label: 'All Brands' },
    { key: 'established', label: 'Established' },
    { key: 'upcoming', label: 'Upcoming Brand' },
  ]
  const sortTabs = [
    { key: 'default', label: 'Default' },
    { key: 'priceAsc', label: 'Price: Low → High' },
    { key: 'priceDesc', label: 'Price: High → Low' },
  ]

  return (
    <div style={{ display: 'flex', gap: 24, padding: '24px 32px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      {/* Sidebar */}
      <aside style={{
        flex: '0 0 210px', minWidth: 210,
        background: tokens.cardBg, border: `1px solid ${tokens.cardBorder}`,
        borderRadius: 6, padding: 18,
        display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: tokens.mutedText, marginBottom: 8 }}>Brand Type</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {brandTypeTabs.map(bt => (
              <button key={bt.key} onClick={() => setFilterBrandType(bt.key)} style={{
                textAlign: 'left', padding: '8px 10px',
                border: `1px solid ${tokens.cardBorder}`, borderRadius: 4,
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                background: filterBrandType === bt.key ? tokens.primary : tokens.cardBg,
                color: filterBrandType === bt.key ? '#fff' : tokens.bodyText,
              }}>{bt.label}</button>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: tokens.mutedText, marginBottom: 8 }}>Sort</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {sortTabs.map(st => (
              <button key={st.key} onClick={() => setFilterSort(st.key)} style={{
                textAlign: 'left', padding: '8px 10px',
                border: `1px solid ${tokens.cardBorder}`, borderRadius: 4,
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                background: filterSort === st.key ? tokens.primary : tokens.cardBg,
                color: filterSort === st.key ? '#fff' : tokens.bodyText,
              }}>{st.label}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: 14, background: tokens.tipBoxBg, borderRadius: 4, fontSize: 12, color: tokens.tipBoxText, lineHeight: 1.55 }}>
          <strong style={{ display: 'block', marginBottom: 4 }}>Unlock Order Discounts</strong>
          Add upcoming-brand SKUs alongside established ones to earn a cart-wide discount (up to 1.5%).
        </div>
      </aside>

      {/* Product grid */}
      <div style={{ flex: 1, minWidth: 380 }}>
        <div style={{ marginBottom: 14, fontSize: 13, color: tokens.mutedText }}>
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18 }}>
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              tokens={tokens}
              formatINR={formatINR}
              onClick={() => goProduct(p.id)}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: '48px 0', textAlign: 'center', color: tokens.mutedText, fontSize: 14 }}>
            No products match your filters.
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Product detail view ──────────────────────────────────────────────────────
function ProductView({ config, state }) {
  const { tokens, products, tiers, formatINR, getTierForPct, nextTierInfo } = config
  const {
    productId, cart, setCart,
    detailSets, setDetailSets,
    detailSetsDraft, setDetailSetsDraft,
    infoOpenDetail, setInfoOpenDetail,
    addedFlash, setAddedFlash,
    goCatalog, setFilterBrandType,
  } = state

  const product = products.find(p => p.id === productId)
  if (!product) return null

  const [imgFailed, setImgFailed] = useState(false)
  const hasImage = !!product.image && !imgFailed
  const isUpcoming = product.brandType === 'upcoming'
  const maxSets = computeMaxSets(product.price)

  // Cart metrics for nudge
  const upcomingProducts = products.filter(p => p.brandType === 'upcoming')
  const upcomingValue = upcomingProducts.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0)
  const totalValue = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p2 = products.find(p => p.id === id)
    return sum + (p2 ? qty * p2.price : 0)
  }, 0)
  const upcomingPct = totalValue > 0 ? (upcomingValue / totalValue) * 100 : 0
  const tier = getTierForPct(upcomingPct)
  const nextTier = nextTierInfo(upcomingValue, totalValue)

  const currentSetsDraft = detailSetsDraft !== null ? detailSetsDraft : String(detailSets)

  const decDetailQty = () => setDetailSets(s => Math.max(1, s - 1))
  const incDetailQty = () => setDetailSets(s => Math.min(maxSets, s + 1))

  const commitInput = () => {
    const n = parseInt(detailSetsDraft ?? '', 10)
    const clamped = isNaN(n) ? detailSets : Math.max(1, Math.min(maxSets, n))
    setDetailSets(clamped)
    setDetailSetsDraft(null)
  }

  const addToCart = () => {
    const units = detailSets * product.moq
    setCart(c => ({ ...c, [product.id]: units }))
    setAddedFlash(true)
    setTimeout(() => setAddedFlash(false), 1600)
  }

  const lineTotal = detailSets * product.moq * product.price

  return (
    <div style={{ padding: '28px 32px', maxWidth: 1080, margin: '0 auto' }}>
      <button
        onClick={goCatalog}
        style={{ background: 'none', border: 'none', color: tokens.mutedText, fontSize: 13, cursor: 'pointer', padding: '0 0 18px', display: 'flex', alignItems: 'center', gap: 6 }}
      >← Back to catalogue</button>
      <div style={{ display: 'flex', gap: 44, flexWrap: 'wrap' }}>
        {/* Image */}
        <div style={{ flex: '1 1 360px', minWidth: 280 }}>
          <div style={{ aspectRatio: '1', borderRadius: 8, overflow: 'hidden', background: '#f8fafd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {hasImage
              ? <img src={product.image} alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={() => setImgFailed(true)} />
              : <div style={{
                  width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  background: `repeating-linear-gradient(45deg,${tokens.comingSoonStripe1},${tokens.comingSoonStripe1} 12px,${tokens.comingSoonStripe2} 12px,${tokens.comingSoonStripe2} 24px)`,
                }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🚀</div>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: tokens.comingSoonText, fontWeight: 700, letterSpacing: '0.04em' }}>COMING SOON</span>
                </div>}
          </div>
        </div>

        {/* Info */}
        <div style={{ flex: '1 1 360px', minWidth: 280, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{
            fontSize: 10.5, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase',
            padding: '4px 9px', borderRadius: 3, width: 'fit-content',
            background: isUpcoming ? tokens.upcomingBadgeBg : tokens.establishedBadgeBg,
            color: isUpcoming ? tokens.upcomingBadgeText : tokens.establishedBadgeText,
          }}>{isUpcoming ? 'Upcoming Brand' : 'Established'}</span>
          <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.03em', color: tokens.mutedText, fontWeight: 600 }}>{product.brand}</span>
          <h1 style={{ fontSize: 22, margin: 0, fontWeight: 700, color: tokens.bodyText }}>{product.name}</h1>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: tokens.secondaryText, margin: 0 }}>{product.desc}</p>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, paddingTop: 12, marginTop: 4, borderTop: `1px solid ${tokens.cardBorder}` }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: 26, color: tokens.primary }}>{formatINR(product.price)}</span>
            <span style={{ fontSize: 14, color: tokens.mutedText }}>/ {product.unit}</span>
          </div>
          <div style={{ fontSize: 12.5, color: tokens.mutedText }}>Minimum order: {product.moq} {product.unit}{product.moq > 1 ? 's' : ''}</div>

          {/* Sets stepper */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: tokens.mutedText }}>
              Number of Sets{' '}
              <span style={{ textTransform: 'none', fontWeight: 500, letterSpacing: 0, color: tokens.disabled }}>
                (1 set = {product.moq} {product.unit}{product.moq > 1 ? 's' : ''})
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${tokens.cardBorder}`, borderRadius: 4, width: 'fit-content', background: '#fff' }}>
              <button
                onClick={decDetailQty}
                disabled={detailSets <= 1}
                style={{
                  width: 36, height: 36, border: 'none', background: 'none',
                  fontSize: 18, fontWeight: 700, cursor: detailSets <= 1 ? 'not-allowed' : 'pointer',
                  color: detailSets <= 1 ? tokens.disabled : tokens.bodyText,
                }}
              >−</button>
              <input
                value={currentSetsDraft}
                onChange={e => setDetailSetsDraft(e.target.value)}
                onBlur={commitInput}
                style={{
                  width: 56, height: 36, border: 'none',
                  borderLeft: `1px solid ${tokens.cardBorder}`, borderRight: `1px solid ${tokens.cardBorder}`,
                  fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: 15,
                  textAlign: 'center', outline: 'none', background: 'none', color: tokens.bodyText,
                }}
              />
              <button
                onClick={incDetailQty}
                disabled={detailSets >= maxSets}
                style={{
                  width: 36, height: 36, border: 'none', background: 'none',
                  fontSize: 18, fontWeight: 700, cursor: detailSets >= maxSets ? 'not-allowed' : 'pointer',
                  color: detailSets >= maxSets ? tokens.disabled : tokens.bodyText,
                }}
              >+</button>
            </div>
            {detailSets >= maxSets && (
              <div style={{ fontSize: 12, color: tokens.disabled }}>Maximum {maxSets} sets for this item</div>
            )}
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13.5, color: tokens.secondaryText }}>
              = {detailSets * product.moq} {product.unit}s
            </div>
            <div style={{ background: tokens.detailTotalBg, borderRadius: 4, padding: '12px 16px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, fontWeight: 700, color: tokens.primary }}>
              Total: {formatINR(lineTotal)}
            </div>
          </div>

          {/* Discount nudge */}
          {isUpcoming ? (
            <div style={{ position: 'relative', background: tokens.upcomingNudgeBg, border: `1px solid ${tokens.upcomingNudgeBorder}`, borderRadius: 4, padding: '12px 16px', fontSize: 13, color: tokens.upcomingBadgeText, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ flex: 1 }}>
                Adding this SKU contributes to your upcoming-brand share and unlocks cart-wide discounts.
              </div>
              <button
                onClick={() => setInfoOpenDetail(v => !v)}
                style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: `1px solid ${tokens.accent}`, background: 'none',
                  color: tokens.accent, fontSize: 11, fontWeight: 700,
                  cursor: 'pointer', flex: '0 0 20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}
              >i
                {infoOpenDetail && <TierPopover tiers={tiers} formatINR={formatINR} onClose={() => setInfoOpenDetail(false)} />}
              </button>
            </div>
          ) : Object.keys(cart).some(id => products.find(p => p.id === id)?.brandType === 'upcoming') ? (
            <div style={{ background: tokens.upcomingNudgeBg, border: `1px solid ${tokens.upcomingNudgeBorder}`, borderRadius: 4, padding: '12px 16px', fontSize: 13, color: tokens.upcomingBadgeText }}>
              {tier.pct > 0
                ? nextTier
                  ? <>Current discount: <strong>{tier.pct}%</strong>. Add {formatINR(nextTier.amountNeeded)} more of upcoming brands to reach <strong>{nextTier.nextDiscountPct}%</strong>.</>
                  : <>You've reached the maximum discount of <strong>1.5%</strong> — great job!</>
                : nextTier
                  ? <>Add {formatINR(nextTier.amountNeeded)} more of upcoming brands to unlock <strong>{nextTier.nextDiscountPct}%</strong> off.</>
                  : null}
            </div>
          ) : (
            <div style={{ background: tokens.establishedNudgeBg, border: `1px solid ${tokens.establishedNudgeBorder}`, borderRadius: 4, padding: '12px 16px', fontSize: 13, color: '#7a5c00' }}>
              <button
                onClick={() => { setFilterBrandType('upcoming'); goCatalog() }}
                style={{ background: 'none', border: 'none', padding: 0, color: tokens.accent, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}
              >Add an upcoming-brand SKU</button>
              {' '}to unlock a cart-wide discount.
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={addToCart}
            style={{
              width: '100%', background: tokens.addToCartBtnBg, color: '#fff',
              border: 'none', borderRadius: 4,
              fontSize: 15, fontWeight: 700, padding: '13px 20px',
              cursor: 'pointer', marginTop: 4,
            }}
          >{addedFlash ? 'Added to Cart ✓' : 'Add to Cart'}</button>
        </div>
      </div>
    </div>
  )
}

// ─── Cart line item ───────────────────────────────────────────────────────────
function CartLineItem({ product, qty, tokens, formatINR, onInc, onDec, onRemove }) {
  const [imgFailed, setImgFailed] = useState(false)
  const hasImage = !!product.image && !imgFailed
  const isUpcoming = product.brandType === 'upcoming'
  const maxSets = computeMaxSets(product.price)
  const maxUnits = maxSets * product.moq
  const sets = qty / product.moq

  return (
    <div style={{
      display: 'flex', gap: 14, alignItems: 'center',
      background: tokens.cardBg, border: `1px solid ${tokens.cardBorder}`,
      borderRadius: 6, padding: '12px 14px',
    }}>
      <div style={{ width: 56, height: 56, borderRadius: 4, overflow: 'hidden', background: tokens.upcomingBadgeBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 56px' }}>
        {hasImage
          ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setImgFailed(true)} />
          : <span style={{ fontSize: 20 }}>🚀</span>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', padding: '2px 6px', borderRadius: 3, display: 'inline-block', marginBottom: 3, background: isUpcoming ? tokens.upcomingBadgeBg : tokens.establishedBadgeBg, color: isUpcoming ? tokens.upcomingBadgeText : tokens.establishedBadgeText }}>{isUpcoming ? 'Upcoming' : 'Established'}</div>
        <div style={{ fontSize: 11, textTransform: 'uppercase', color: tokens.mutedText, fontWeight: 600 }}>{product.brand}</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: tokens.bodyText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: tokens.mutedText }}>{formatINR(product.price)}/{product.unit}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${tokens.cardBorder}`, borderRadius: 4, background: '#fff' }}>
        <button onClick={onDec} disabled={qty <= product.moq}
          style={{ width: 30, height: 30, border: 'none', background: 'none', fontSize: 16, fontWeight: 700, cursor: qty <= product.moq ? 'not-allowed' : 'pointer', color: qty <= product.moq ? tokens.disabled : tokens.bodyText }}>−</button>
        <span style={{ width: 40, textAlign: 'center', fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontWeight: 700, color: tokens.bodyText }}>{sets}</span>
        <button onClick={onInc} disabled={qty >= maxUnits}
          style={{ width: 30, height: 30, border: 'none', background: 'none', fontSize: 16, fontWeight: 700, cursor: qty >= maxUnits ? 'not-allowed' : 'pointer', color: qty >= maxUnits ? tokens.disabled : tokens.bodyText }}>+</button>
      </div>
      <div style={{ minWidth: 90, textAlign: 'right', fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: 15, color: tokens.primary }}>
        {formatINR(product.price * qty)}
      </div>
      <button onClick={onRemove} style={{ background: 'none', border: 'none', color: tokens.disabled, fontSize: 12.5, textDecoration: 'underline', cursor: 'pointer', flex: '0 0 auto' }}>Remove</button>
    </div>
  )
}

// ─── Cart view ────────────────────────────────────────────────────────────────
function CartView({ config, state }) {
  const { tokens, products, tiers, formatINR, getTierForPct, nextTierInfo } = config
  const { cart, setCart, infoOpenCart, setInfoOpenCart, goCatalog } = state

  const cartEntries = Object.entries(cart).filter(([, qty]) => qty > 0)
  const cartProducts = cartEntries.map(([id, qty]) => ({ product: products.find(p => p.id === id), qty })).filter(x => x.product)

  const subtotal = cartProducts.reduce((s, { product, qty }) => s + product.price * qty, 0)
  const upcomingValue = cartProducts.filter(x => x.product.brandType === 'upcoming').reduce((s, { product, qty }) => s + product.price * qty, 0)
  const upcomingPct = subtotal > 0 ? (upcomingValue / subtotal) * 100 : 0
  const tier = getTierForPct(upcomingPct)
  const discountAmt = subtotal * (tier.pct / 100)
  const total = subtotal - discountAmt
  const nextTier = nextTierInfo(upcomingValue, subtotal)

  // bar: 0–50% share maps to 0–100% bar width, capped at 100
  const barPct = Math.min(100, upcomingPct * 2)
  const tickPositions = [{ share: 10, label: '10%' }, { share: 20, label: '20%' }, { share: 40, label: '40%' }]

  const updateCartQty = (id, delta, moq) => {
    setCart(c => {
      const current = c[id] || 0
      const maxSets = computeMaxSets(products.find(p => p.id === id)?.price ?? 0)
      const maxUnits = maxSets * moq
      const next = Math.max(moq, Math.min(maxUnits, current + delta * moq))
      return { ...c, [id]: next }
    })
  }

  const removeFromCart = (id) => {
    setCart(c => {
      const n = { ...c }
      delete n[id]
      return n
    })
  }

  if (cartProducts.length === 0) {
    return (
      <div style={{ padding: '48px 32px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: tokens.cardBg, border: `1px solid ${tokens.cardBorder}`, borderRadius: 6, padding: '48px 64px', textAlign: 'center' }}>
          <p style={{ fontSize: 16, color: tokens.mutedText, marginBottom: 24 }}>Your cart is empty.</p>
          <button onClick={goCatalog} style={{ background: tokens.primary, color: '#fff', border: 'none', borderRadius: 4, padding: '10px 24px', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Browse Catalogue</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: '24px 32px', display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {/* Line items */}
      <div style={{ flex: '2 1 480px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cartProducts.map(({ product, qty }) => (
          <CartLineItem
            key={product.id}
            product={product}
            qty={qty}
            tokens={tokens}
            formatINR={formatINR}
            onInc={() => updateCartQty(product.id, 1, product.moq)}
            onDec={() => updateCartQty(product.id, -1, product.moq)}
            onRemove={() => removeFromCart(product.id)}
          />
        ))}
      </div>

      {/* Order summary */}
      <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Share meter */}
        <div style={{ background: tokens.cardBg, border: `1px solid ${tokens.cardBorder}`, borderRadius: 6, padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tokens.mutedText }}>Upcoming-Brand Share</span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: 16, color: tokens.accent }}>{upcomingPct.toFixed(1)}%</span>
          </div>
          <div style={{ position: 'relative', height: 10, background: tokens.progressBg, borderRadius: 5, marginBottom: 20 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', background: tokens.progressFill, borderRadius: 5, width: `${barPct}%`, transition: 'width 0.3s' }} />
            {tickPositions.map(({ share, label }) => {
              const pos = share * 2
              return (
                <div key={share} style={{ position: 'absolute', left: `${pos}%`, top: '100%' }}>
                  <div style={{ width: 1, height: 6, background: tokens.divider, marginLeft: -0.5 }} />
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: tokens.disabled, position: 'absolute', transform: 'translateX(-50%)', whiteSpace: 'nowrap', top: 8 }}>{label}</span>
                </div>
              )
            })}
          </div>
          <div style={{ fontSize: 13, color: tokens.secondaryText, marginTop: 8 }}>
            {nextTier
              ? <>Add {formatINR(nextTier.amountNeeded)} more of upcoming brands to reach <strong>{nextTier.thresholdPct}%</strong> share ({nextTier.nextDiscountPct}% discount).</>
              : tier.pct > 0
                ? <>Maximum discount reached!</>
                : <>Add upcoming-brand SKUs to unlock discounts.</>}
          </div>
        </div>

        {/* Current discount card */}
        <div style={{ background: tokens.discountCardBg, borderRadius: 6, padding: '16px 18px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tokens.discountLabelColor, marginBottom: 6 }}>Current Discount</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 800, fontSize: 28, color: tokens.accent }}>{tier.pct}%</span>
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setInfoOpenCart(v => !v)}
                style={{ width: 20, height: 20, borderRadius: '50%', border: `1px solid ${tokens.accent}`, background: 'none', color: tokens.accent, fontSize: 11, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >i</button>
              {infoOpenCart && <TierPopover tiers={tiers} formatINR={formatINR} onClose={() => setInfoOpenCart(false)} />}
            </div>
          </div>
          <div style={{ fontSize: 12, color: tokens.discountSubColor, marginTop: 4 }}>(upcoming = {upcomingPct.toFixed(1)}% of order)</div>
        </div>

        {/* Order totals */}
        <div style={{ background: tokens.cardBg, border: `1px solid ${tokens.cardBorder}`, borderRadius: 6, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: tokens.secondaryText, marginBottom: 8 }}>
            <span>Subtotal</span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{formatINR(subtotal)}</span>
          </div>
          {discountAmt > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: tokens.accent, marginBottom: 8 }}>
              <span>Discount ({tier.pct}%)</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>−{formatINR(discountAmt)}</span>
            </div>
          )}
          <div style={{ borderTop: `1px solid ${tokens.cardBorder}`, paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 700, color: tokens.bodyText }}>
            <span>Total</span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{formatINR(total)}</span>
          </div>
          <button style={{ width: '100%', marginTop: 16, background: tokens.checkoutBtnBg, color: '#fff', border: 'none', borderRadius: 4, fontSize: 14, fontWeight: 700, padding: '13px 20px', cursor: 'pointer' }}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Portal root ──────────────────────────────────────────────────────────────
export default function WholesalePortal({ config }) {
  const { tokens, products } = config
  const state = usePortalState()
  const { view, cart, filterCategory, setFilterCategory, filterBrandType, setFilterBrandType, search, setSearch, goCatalog, goCart } = state

  const cartCount = Object.values(cart).reduce((s, v) => s + (v > 0 ? 1 : 0), 0)

  return (
    <div style={{ minHeight: '100vh', background: tokens.pageBg, fontFamily: "'Public Sans', Helvetica, Arial, sans-serif", color: tokens.bodyText }}>
      <Header
        config={config}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        goCatalog={goCatalog}
        goCart={goCart}
      />
      <CategoryNav
        config={config}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />
      {view === 'catalog' && <CatalogView config={config} state={state} />}
      {view === 'product' && <ProductView config={config} state={state} />}
      {view === 'cart' && <CartView config={config} state={state} />}
    </div>
  )
}
