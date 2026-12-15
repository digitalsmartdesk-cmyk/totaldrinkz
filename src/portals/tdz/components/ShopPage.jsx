import { useMemo } from 'react'
import { PRODUCTS, HOME_FAST_MOVING, maxSetsFor } from '../products.js'
import ProductCard from './ProductCard.jsx'

export default function ShopPage({ tab, onSelectTab, category, search, sort, cart, onOpenProduct, onAddSet }) {
  const allFast = useMemo(() => PRODUCTS.filter((p) => p.brandType === 'fast'), [])
  const allRising = useMemo(() => PRODUCTS.filter((p) => p.brandType === 'rising'), [])

  const q = search.trim().toLowerCase()
  const filtering = !!q || category !== 'All'
  const eff = filtering && tab === 'home' ? 'all' : tab

  const matches = (p) => (!q || (p.brand + ' ' + p.name).toLowerCase().includes(q)) && (category === 'All' || p.category === category)
  const sortList = (list) => {
    if (sort === 'asc') return list.slice().sort((a, b) => a.price - b.price)
    if (sort === 'desc') return list.slice().sort((a, b) => b.price - a.price)
    return list
  }

  const fastBase = eff === 'home' ? HOME_FAST_MOVING.map((id) => allFast.find((p) => p.id === id)).filter(Boolean) : allFast
  const fastItems = sortList(fastBase.filter(matches))
  const risingItems = sortList(allRising.filter(matches))

  const showFast = eff !== 'r'
  const showRising = eff !== 'f'
  const isHome = eff === 'home'

  let sections = []
  if (showFast) {
    sections.push({
      key: 'fast',
      num: '01',
      title: 'Fast Moving',
      brands: 'Horlicks, Bournvita, Tata Tea, Nescafe, Coca-Cola, Pepsi, Real, Red Bull, Monster',
      note: null,
      items: fastItems,
      showMore: isHome,
      fill: 'linear-gradient(160deg,#d9e6fb 0%,#eef4fe 100%)',
    })
  }
  if (showRising) {
    sections.push({
      key: 'rising',
      num: '02',
      title: 'Rising Brands',
      brands: 'Sting, XXX Vitamin, Raw Pressery, Rasa, Phyto',
      note: 'Rising Brands in your cart earn up to 1.5% off, from 10% of order value.',
      items: risingItems,
      showMore: false,
      fill: 'linear-gradient(160deg,#d5f0de 0%,#eef9f2 100%)',
    })
  }
  if (filtering) sections = sections.filter((s) => s.items.length > 0)

  const isEmpty = sections.length === 0

  return (
    <main className="tdz-shop-main">
      {sections.map((sec) => (
        <section className="tdz-section" key={sec.key}>
          <div className="tdz-section-head" style={{ background: sec.fill }}>
            <span className="tdz-section-num mono">N° {sec.num}</span>
            <h2 className="tdz-section-title">{sec.title}</h2>
            <div className="tdz-section-copy">
              <p className="tdz-section-brands">{sec.brands}</p>
              {sec.note && <p className="tdz-section-note">{sec.note}</p>}
            </div>
            {sec.showMore && (
              <button type="button" className="tdz-section-more" onClick={() => onSelectTab('f')}>
                View all {allFast.length}
              </button>
            )}
          </div>
          <div className="tdz-grid">
            {sec.items.map((p) => {
              const qty = cart[p.id] || 0
              const cap = maxSetsFor(p) * p.moq
              return (
                <ProductCard key={p.id} product={p} qty={qty} cap={cap} onOpen={() => onOpenProduct(p.id)} onAdd={() => onAddSet(p.id)} />
              )
            })}
          </div>
        </section>
      ))}
      {isEmpty && <p className="tdz-empty">No products match "{search.trim()}".</p>}
    </main>
  )
}
