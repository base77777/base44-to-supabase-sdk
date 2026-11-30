import { Link } from 'react-router-dom'
import { categoryBySlug } from '../../data/categories'
import { colorBySlug } from '../../data/colors'
import { discountPercent } from '../../data/products'
import { toFaDigits } from '../../lib/format'
import { useStore } from '../../context/StoreContext'
import Icon from '../ui/Icon'
import Price from '../ui/Price'

export default function ProductCard({ product, priority = false }) {
  const { toggleFavorite, isFavorite } = useStore()
  const favorite = isFavorite(product.id)
  const discount = discountPercent(product)
  const category = categoryBySlug(product.category)

  return (
    <article className="p-card">
      <div className="p-card__media">
        <Link to={`/product/${product.slug}`} aria-label={product.name} tabIndex={-1}>
          <img
            className="p-card__img p-card__img--main"
            src={product.images[0]}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
          />
          <img
            className="p-card__img p-card__img--alt"
            src={product.images[1] ?? product.images[0]}
            alt=""
            loading="lazy"
            aria-hidden="true"
          />
        </Link>

        <div className="p-card__badges">
          {discount > 0 && <span className="badge">{toFaDigits(discount)}٪ تخفیف</span>}
          {product.isNew && <span className="badge badge--pink">جدید</span>}
        </div>

        <button
          type="button"
          className={`p-card__fav ${favorite ? 'is-active' : ''}`}
          aria-pressed={favorite}
          aria-label={favorite ? `حذف ${product.name} از علاقه‌مندی‌ها` : `افزودن ${product.name} به علاقه‌مندی‌ها`}
          onClick={() => toggleFavorite(product.id)}
        >
          <Icon name="heart" size={18} filled={favorite} />
        </button>

        <Link className="p-card__cta" to={`/product/${product.slug}`}>
          مشاهده محصول
        </Link>
      </div>

      <div className="p-card__body">
        <span className="p-card__meta">
          {category ? category.name : ''} · موجود در {toFaDigits(product.colors.length)} رنگ
        </span>
        <h3 className="p-card__name">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className="p-card__row">
          <Price product={product} />
          <span className="swatch-dots" aria-hidden="true">
            {product.colors.slice(0, 4).map((slug) => {
              const color = colorBySlug(slug)
              return <i key={slug} style={{ background: color?.hex }} />
            })}
          </span>
        </div>
      </div>
    </article>
  )
}
