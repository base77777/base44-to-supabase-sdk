import { useEffect, useState } from 'react'
import { categories, countForCategory } from '../../data/categories'
import { COLORS } from '../../data/colors'
import { allSizes, priceBounds, products } from '../../data/products'
import { formatPrice, toFaDigits } from '../../lib/format'

const bounds = priceBounds()
const sizes = allSizes()

export default function FilterPanel({ filters, actions, hasActive }) {
  const [minInput, setMinInput] = useState(filters.min ?? '')
  const [maxInput, setMaxInput] = useState(filters.max ?? '')
  const [openGroups, setOpenGroups] = useState({ category: true, color: true, size: true, price: true })

  useEffect(() => setMinInput(filters.min ?? ''), [filters.min])
  useEffect(() => setMaxInput(filters.max ?? ''), [filters.max])

  const toggleGroup = (key) =>
    setOpenGroups((current) => ({ ...current, [key]: !current[key] }))

  const applyPrice = () => {
    const min = minInput === '' ? null : Math.max(0, Number(minInput))
    const max = maxInput === '' ? null : Math.max(0, Number(maxInput))
    actions.setPrice(
      Number.isFinite(min) ? min : null,
      Number.isFinite(max) ? max : null,
    )
  }

  const group = (key, title, body) => (
    <div className="filter-group">
      <button
        type="button"
        className="filter-group__title"
        aria-expanded={openGroups[key]}
        onClick={() => toggleGroup(key)}
      >
        {title}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {openGroups[key] && body}
    </div>
  )

  return (
    <div>
      <div className="filter-head">
        <h2>فیلترها</h2>
        <button type="button" className="filter-reset" onClick={actions.reset} disabled={!hasActive}>
          حذف همه
        </button>
      </div>

      {group(
        'category',
        'دسته‌بندی',
        <div className="filter-list">
          <button
            type="button"
            className="filter-option"
            aria-pressed={!filters.category}
            onClick={() => actions.setCategory('')}
          >
            همه محصولات
            <small>{toFaDigits(products.length)}</small>
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              className="filter-option"
              aria-pressed={filters.category === category.slug}
              onClick={() => actions.setCategory(category.slug)}
            >
              {category.name}
              <small>{toFaDigits(countForCategory(category.slug))}</small>
            </button>
          ))}
        </div>,
      )}

      {group(
        'color',
        'رنگ',
        <div className="color-filter">
          {COLORS.map((color) => (
            <button
              key={color.slug}
              type="button"
              className="color-option"
              aria-pressed={filters.colors.includes(color.slug)}
              onClick={() => actions.toggleColor(color.slug)}
            >
              <i style={{ background: color.hex }} />
              {color.name}
            </button>
          ))}
        </div>,
      )}

      {group(
        'size',
        'سایز',
        <div className="size-filter">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={filters.sizes.includes(size)}
              onClick={() => actions.toggleSize(size)}
            >
              {size === 'Free Size' ? 'فری' : toFaDigits(size)}
            </button>
          ))}
        </div>,
      )}

      {group(
        'price',
        'محدوده قیمت',
        <div>
          <div className="price-inputs">
            <input
              className="input"
              inputMode="numeric"
              placeholder={`از ${toFaDigits(bounds.min / 1000)} هزار`}
              aria-label="حداقل قیمت به تومان"
              value={minInput}
              onChange={(event) => setMinInput(event.target.value.replace(/[^\d]/g, ''))}
              onBlur={applyPrice}
              onKeyDown={(event) => event.key === 'Enter' && applyPrice()}
            />
            <input
              className="input"
              inputMode="numeric"
              placeholder={`تا ${toFaDigits(bounds.max / 1000)} هزار`}
              aria-label="حداکثر قیمت به تومان"
              value={maxInput}
              onChange={(event) => setMaxInput(event.target.value.replace(/[^\d]/g, ''))}
              onBlur={applyPrice}
              onKeyDown={(event) => event.key === 'Enter' && applyPrice()}
            />
          </div>
          <p className="price-hint">
            محدوده فعلی: {formatPrice(bounds.min)} تا {formatPrice(bounds.max)}
          </p>
        </div>,
      )}

      <div className="filter-group">
        <button
          type="button"
          className="filter-option"
          aria-pressed={filters.sale}
          onClick={() => actions.setSale(!filters.sale)}
        >
          فقط کالاهای تخفیف‌دار
          <span className="swatch-dots">
            <i style={{ background: 'var(--pink)' }} />
          </span>
        </button>
      </div>
    </div>
  )
}
