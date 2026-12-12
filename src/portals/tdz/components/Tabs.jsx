const TABS = [
  { key: 'home', label: 'Featured', count: 15 },
  { key: 'all', label: 'All', count: 30 },
  { key: 'f', label: 'Fast Moving', count: 25 },
  { key: 'r', label: 'Rising', count: 5 },
]

export default function Tabs({ tab, onSelectTab }) {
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
