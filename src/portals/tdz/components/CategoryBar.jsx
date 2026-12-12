export const SHORT_LABELS = {
  'Health & Malt Drinks': 'Health & Malt',
  'Tea & Coffee': 'Tea & Coffee',
  'Fruit Juices & Nectars': 'Fruit Juices',
  'Soft Drinks & Water': 'Soft Drinks',
  'Energy Drinks': 'Energy',
}

export default function CategoryBar({ categories, active, onSelect, sort, onSort }) {
  return (
    <div className="tdz-catbar">
      {['All', ...categories].map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onSelect(c)}
          aria-pressed={active === c}
          className={'tdz-cat-chip' + (active === c ? ' tdz-cat-chip--active' : '')}
        >
          {c === 'All' ? 'All' : SHORT_LABELS[c]}
        </button>
      ))}
      <label className="tdz-sort">
        Sort
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">Featured order</option>
          <option value="asc">Price, low to high</option>
          <option value="desc">Price, high to low</option>
        </select>
      </label>
    </div>
  )
}
