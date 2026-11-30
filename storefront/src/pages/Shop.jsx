import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import FilterPanel from '../components/shop/FilterPanel'
import Icon from '../components/ui/Icon'
import ProductCard from '../components/product/ProductCard'
import Reveal from '../components/ui/Reveal'
import { categories, categoryBySlug } from '../data/categories'
import { colorBySlug } from '../data/colors'
import { products } from '../data/products'
import { toFaDigits } from '../lib/format'

const SORT_OPTIONS = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
  { value: 'bestseller', label: 'پرفروش‌ترین' },
]

const parseList = (value) => (value ? value.split(',').filter(Boolean) : [])

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filters = useMemo(
    () => ({
      q: params.get('q') ?? '',
      category: params.get('category') ?? '',
      colors: parseList(params.get('color')),
      sizes: parseList(params.get('size')),
      min: params.get('min') ? Number(params.get('min')) : null,
      max: params.get('max') ? Number(params.get('max')) : null,
      sale: params.get('sale') === '1',
      newOnly: params.get('new') === '1',
      sort: params.get('sort') ?? 'newest',
    }),
    [params],
  )

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined || value === false) {
        next.delete(key)
      } else if (Array.isArray(value)) {
        if (value.length === 0) next.delete(key)
        else next.set(key, value.join(','))
      } else {
        next.set(key, String(value))
      }
    })
    setParams(next, { replace: true })
  }

  const actions = {
    setCategory: (slug) => update({ category: slug }),
    toggleColor: (slug) =>
      update({
        color: filters.colors.includes(slug)
          ? filters.colors.filter((item) => item !== slug)
          : [...filters.colors, slug],
      }),
    toggleSize: (size) =>
      update({
        size: filters.sizes.includes(size)
          ? filters.sizes.filter((item) => item !== size)
          : [...filters.sizes, size],
      }),
    setPrice: (min, max) => update({ min, max }),
    setSale: (value) => update({ sale: value ? '1' : '' }),
    reset: () => setParams(new URLSearchParams(), { replace: true }),
  }

  const hasActive =
    Boolean(filters.category) ||
    filters.colors.length > 0 ||
    filters.sizes.length > 0 ||
    filters.min !== null ||
    filters.max !== null ||
    filters.sale ||
    filters.newOnly

  const results = useMemo(() => {
    let list = [...products]

    if (filters.category) list = list.filter((product) => product.category === filters.category)
    if (filters.colors.length)
      list = list.filter((product) => product.colors.some((color) => filters.colors.includes(color)))
    if (filters.sizes.length)
      list = list.filter((product) => product.sizes.some((size) => filters.sizes.includes(size)))
    if (filters.min !== null) list = list.filter((product) => product.price >= filters.min)
    if (filters.max !== null) list = list.filter((product) => product.price <= filters.max)
    if (filters.sale) list = list.filter((product) => product.price < product.regularPrice)
    if (filters.newOnly) list = list.filter((product) => product.isNew)

    if (filters.q.trim()) {
      const term = filters.q.trim().toLowerCase()
      list = list.filter((product) => {
        const categoryName = categoryBySlug(product.category)?.name ?? ''
        return [product.name, product.englishName, product.shortDescription, categoryName]
          .join(' ')
          .toLowerCase()
          .includes(term)
      })
    }

    switch (filters.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'bestseller':
        list.sort((a, b) => b.sold - a.sold)
        break
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }

    return list
  }, [filters])

  const activeCategory = filters.category ? categoryBySlug(filters.category) : null
  const title = filters.sale
    ? 'تخفیف‌ها'
    : filters.newOnly
      ? 'جدیدترین‌ها'
      : activeCategory
        ? activeCategory.name
        : 'فروشگاه'

  const chips = [
    activeCategory && {
      key: 'category',
      label: activeCategory.name,
      clear: () => update({ category: '' }),
    },
    filters.sale && { key: 'sale', label: 'تخفیف‌دار', clear: () => update({ sale: '' }) },
    filters.newOnly && { key: 'new', label: 'جدید', clear: () => update({ new: '' }) },
    ...filters.colors.map((color) => ({
      key: `color-${color}`,
      label: `رنگ: ${colorBySlug(color)?.name ?? color}`,
      clear: () => actions.toggleColor(color),
    })),
    ...filters.sizes.map((size) => ({
      key: `size-${size}`,
      label: `سایز: ${size === 'Free Size' ? 'فری' : toFaDigits(size)}`,
      clear: () => actions.toggleSize(size),
    })),
    (filters.min !== null || filters.max !== null) && {
      key: 'price',
      label: 'محدوده قیمت',
      clear: () => update({ min: '', max: '' }),
    },
    filters.q && {
      key: 'q',
      label: `جستجو: ${filters.q}`,
      clear: () => update({ q: '' }),
    },
  ].filter(Boolean)

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'صفحه اصلی', to: '/' },
              { label: 'فروشگاه', to: '/shop' },
              ...(title !== 'فروشگاه' ? [{ label: title }] : []),
            ]}
          />
          <h1 className="page-head__title">{title}</h1>
          <p className="page-head__lede">
            {results.length > 0
              ? `${toFaDigits(results.length)} محصول برای انتخاب شما آماده است.`
              : 'با تغییر فیلترها محصولات بیشتری را ببینید.'}
          </p>
        </div>
      </div>

      <div className="container shop">
        <aside className="shop__aside" aria-label="فیلتر محصولات">
          <FilterPanel filters={filters} actions={actions} hasActive={hasActive} />
        </aside>

        <div>
          <div className="shop__toolbar">
            <div className="toolbar__group toolbar__group--search">
              <button
                type="button"
                className="btn btn--ghost btn--sm filter-trigger"
                onClick={() => setFiltersOpen(true)}
              >
                <Icon name="filter" size={16} />
                فیلترها
                {chips.length > 0 && <span className="badge-pill">{toFaDigits(chips.length)}</span>}
              </button>

              <div className="search-inline">
                <Icon name="search" size={17} />
                <input
                  className="input"
                  type="search"
                  value={filters.q}
                  onChange={(event) => update({ q: event.target.value })}
                  placeholder="جستجو در محصولات"
                  aria-label="جستجو در محصولات"
                />
              </div>
            </div>

            <div className="toolbar__group">
              <span className="result-count">{toFaDigits(results.length)} محصول</span>
              <label className="sort-wrap">
                مرتب‌سازی:
                <select
                  className="select sort-select"
                  value={filters.sort}
                  onChange={(event) => update({ sort: event.target.value })}
                  aria-label="مرتب‌سازی محصولات"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="active-chips">
              {chips.map((chip) => (
                <span className="chip" key={chip.key}>
                  {chip.label}
                  <button type="button" onClick={chip.clear} aria-label={`حذف فیلتر ${chip.label}`}>
                    <Icon name="close" size={12} />
                  </button>
                </span>
              ))}
              <button type="button" className="chip" onClick={actions.reset} style={{ padding: '0 12px' }}>
                حذف همه فیلترها
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="empty-state">
              <h3>محصولی با این مشخصات پیدا نشد</h3>
              <p>فیلترها را تغییر دهید یا همه محصولات را ببینید.</p>
              <button type="button" className="btn btn--sm" onClick={actions.reset}>
                حذف فیلترها
              </button>
            </div>
          ) : (
            <div className="p-grid p-grid--3">
              {results.map((product, index) => (
                <Reveal key={product.id} delay={(index % 3) * 60}>
                  <ProductCard product={product} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* فیلتر موبایل */}
      <div
        className={`scrim ${filtersOpen ? 'is-open' : ''}`.trim()}
        onClick={() => setFiltersOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`drawer drawer--start ${filtersOpen ? 'is-open' : ''}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="فیلتر محصولات"
      >
        <div className="drawer__head">
          <h2 className="drawer__title">فیلتر محصولات</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setFiltersOpen(false)}
            aria-label="بستن فیلترها"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="drawer__scroll">
          <FilterPanel filters={filters} actions={actions} hasActive={hasActive} />
          <div className="filter-actions">
            <button type="button" className="btn btn--block" onClick={() => setFiltersOpen(false)}>
              نمایش {toFaDigits(results.length)} محصول
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
