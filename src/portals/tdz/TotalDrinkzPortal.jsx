import { useEffect, useMemo, useState } from 'react'
import './tdz.css'
import { CATEGORIES, formatINR, maxSetsFor, productById, summariseCart } from './products.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Tabs from './components/Tabs.jsx'
import CategoryBar from './components/CategoryBar.jsx'
import ShopPage from './components/ShopPage.jsx'
import ProductDetailPage from './components/ProductDetailPage.jsx'
import CartPage from './components/CartPage.jsx'
import CheckoutPage from './components/CheckoutPage.jsx'
import OrderPlacedPage from './components/OrderPlacedPage.jsx'
import Footer from './components/Footer.jsx'

const EMPTY_FORM = { name: '', contact: '', phone: '', address: '', gstin: '', notes: '' }

export default function TotalDrinkzPortal() {
  const [view, setView] = useState('shop')
  const [tab, setTab] = useState('home')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})
  const [pid, setPid] = useState(null)
  const [sets, setSets] = useState(1)
  const [flash, setFlash] = useState(false)
  const [infoOpen, setInfoOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [tried, setTried] = useState(false)
  const [order, setOrder] = useState(null)

  const goShop = () => setView('shop')
  const goCart = () => setView('cart')
  const goCheckout = () => setView('checkout')

  const selectTab = (key) => {
    setTab(key)
    setView('shop')
  }
  const selectCategory = (cat) => {
    setCategory(cat)
    setView('shop')
  }
  const seeFast = () => selectTab('f')
  const seeRising = () => selectTab('r')

  const openProduct = (id) => {
    const p = productById(id)
    const existing = cart[id] || 0
    setPid(id)
    setSets(existing > 0 ? Math.round(existing / p.moq) : 1)
    setFlash(false)
    setView('product')
  }

  const product = pid ? productById(pid) : null

  const incSets = () => setSets((s) => Math.min(maxSetsFor(product), s + 1))
  const decSets = () => setSets((s) => Math.max(1, s - 1))

  const addSet = (id) => {
    const p = productById(id)
    const cap = maxSetsFor(p) * p.moq
    setCart((c) => ({ ...c, [id]: Math.min(cap, (c[id] || 0) + p.moq) }))
  }

  const addDetail = () => {
    const units = sets * product.moq
    setCart((c) => ({ ...c, [pid]: units }))
    setFlash(true)
  }

  useEffect(() => {
    if (!flash) return
    const t = setTimeout(() => setFlash(false), 1500)
    return () => clearTimeout(t)
  }, [flash])

  const incLine = (id) => {
    const p = productById(id)
    const cap = maxSetsFor(p) * p.moq
    setCart((c) => ({ ...c, [id]: Math.min(cap, (c[id] || 0) + p.moq) }))
  }
  const decLine = (id) => {
    const p = productById(id)
    setCart((c) => ({ ...c, [id]: Math.max(p.moq, (c[id] || 0) - p.moq) }))
  }
  const removeLine = (id) => {
    setCart((c) => {
      const next = { ...c }
      delete next[id]
      return next
    })
  }

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const p = productById(id)
        return { ...p, qty, lineTotal: p.price * qty }
      })
  }, [cart])

  const summary = useMemo(() => summariseCart(cart), [cart])

  const placeOrder = () => {
    const required = ['name', 'contact', 'phone', 'address']
    const invalid = required.some((k) => !form[k].trim())
    if (invalid) {
      setTried(true)
      return
    }
    const itemCount = cartLines.reduce((sum, l) => sum + l.qty, 0)
    setOrder({
      no: 'TDZ-' + String(Date.now()).slice(-6),
      items: itemCount,
      total: formatINR(summary.total),
      discount: summary.tier.pct.toFixed(1) + '%',
      name: form.name.trim(),
    })
    setCart({})
    setForm(EMPTY_FORM)
    setTried(false)
    setView('done')
  }

  const cartCount = cartLines.length
  const inCart = pid ? (cart[pid] || 0) > 0 : false

  const q = search.trim().toLowerCase()
  const filtering = !!q || category !== 'All'
  const eff = filtering && tab === 'home' ? 'all' : tab
  const showHero = view === 'shop' && eff === 'home'

  return (
    <div className="tdz-portal">
      <Header search={search} onSearchChange={setSearch} onGoShop={goShop} onGoCart={goCart} cartCount={cartCount} />
      {showHero && <Hero onSeeFast={seeFast} onSeeRising={seeRising} onSelectCategory={selectCategory} />}
      <Tabs tab={tab} onSelectTab={selectTab} />
      {view === 'shop' && (
        <>
          <CategoryBar categories={CATEGORIES} active={category} onSelect={selectCategory} sort={sort} onSort={setSort} />
          <ShopPage
            tab={tab}
            onSelectTab={selectTab}
            category={category}
            search={search}
            sort={sort}
            cart={cart}
            onOpenProduct={openProduct}
            onAddSet={addSet}
          />
        </>
      )}
      {view === 'product' && product && (
        <ProductDetailPage
          product={product}
          sets={sets}
          onIncSets={incSets}
          onDecSets={decSets}
          flash={flash}
          inCart={inCart}
          cartSummary={summary}
          onAddDetail={addDetail}
          onGoShop={goShop}
          onGoCart={goCart}
          onSeeRising={seeRising}
        />
      )}
      {view === 'cart' && (
        <CartPage
          cartLines={cartLines}
          summary={summary}
          infoOpen={infoOpen}
          onToggleInfo={() => setInfoOpen((v) => !v)}
          onInc={incLine}
          onDec={decLine}
          onRemove={removeLine}
          onGoShop={goShop}
          onGoCheckout={goCheckout}
        />
      )}
      {view === 'checkout' && (
        <CheckoutPage
          form={form}
          onFieldChange={setField}
          tried={tried}
          cartLines={cartLines}
          summary={summary}
          onPlaceOrder={placeOrder}
          onBackToCart={goCart}
        />
      )}
      {view === 'done' && order && <OrderPlacedPage order={order} onGoShop={goShop} />}
      <Footer onSeeFast={seeFast} onSeeRising={seeRising} onGoCart={goCart} onSelectCategory={selectCategory} />
    </div>
  )
}
