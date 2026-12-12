import { PRODUCTS, HOME_FAST_MOVING } from '../products.js'

export default function Tabs({ tab, onSelectTab }) {
  const fastCount = PRODUCTS.filter((p) => p.brandType === 'fast').length
  const risingCount = PRODUCTS.filter((p) => p.brandType === 'rising').length
  const TABS = [
    { key: 'home', label: 'Featured', count: HOME_FAST_MOVING.length + risingCount },
    { key: 'all', label: 'All', count: PRODUCTS.length },
    { key: 'f', label: 'Fast Moving', count: fastCount },
    { key: 'r', label: 'Rising', count: risingCount },
  ]
  return (
    <nav role="tablist" className="tdz-tabs">
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={tab === t.key}
          onClick={() => onSelectTab(t.key)}
          className={'tdz-tab' + (tab === t.key ? ' tdz-tab--active' : '')}
        >
          {t.label}
          <span className="tdz-tab-count mono">{t.count}</span>
        </button>
      ))}
    </nav>
  )
}
