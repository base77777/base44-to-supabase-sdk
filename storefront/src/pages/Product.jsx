import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categoryBySlug } from '../data/categories'
import { colorBySlug } from '../data/colors'
import {
  findVariant,
  isVariantInStock,
  productBySlug,
  productInStock,
  relatedProducts,
} from '../data/products'
import { formatPrice, toFaDigits } from '../lib/format'
import { useStore } from '../context/StoreContext'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import Price from '../components/ui/Price'
import ProductCard from '../components/product/ProductCard'
import QuantityStepper from '../components/ui/QuantityStepper'
import Reveal from '../components/ui/Reveal'
import SizeGuideModal from '../components/product/SizeGuideModal'
import SectionHeading from '../components/ui/SectionHeading'
import NotFound from './NotFound'

const ACCORDIONS = [
  { key: 'description', label: 'توضیحات محصول' },
  { key: 'fabric', label: 'مشخصات پارچه' },
  { key: 'care', label: 'شرایط نگهداری' },
]

export default function Product() {
  const { slug } = useParams()
  const product = productBySlug(slug)
  const { addItem, toggleFavorite, isFavorite, openCart, notify } = useStore()

  const [activeImage, setActiveImage] = useState(0)
  const [color, setColor] = useState(null)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [openAccordion, setOpenAccordion] = useState('description')
  const [guideOpen, setGuideOpen] = useState(false)

  const related = useMemo(() => (product ? relatedProducts(product, 4) : []), [product])

  if (!product) return <NotFound />

  const category = categoryBySlug(product.category)
  const favorite = isFavorite(product.id)
  const numericSizes = product.sizes.every((item) => /^\d+$/.test(item))

  const colorAvailable = (slugColor) =>
    product.sizes.some((item) => isVariantInStock(product, slugColor, item))
  const sizeAvailable = (item) => product.colors.some((slugColor) => isVariantInStock(product, slugColor, item))

  const variant = color && size ? findVariant(product, color, size) : null
  const canBuy = Boolean(variant && variant.stock > 0)

  const stockMessage = (() => {
    if (!color || !size) return { text: 'برای خرید، رنگ و سایز را انتخاب کنید', warn: false }
    if (!canBuy) return { text: 'این ترکیب رنگ و سایز ناموجود است', warn: true }
    if (variant.stock <= 3) return { text: `تنها ${toFaDigits(variant.stock)} عدد در انبار`, warn: false }
    return { text: 'موجود در انبار', warn: false }
  })()

  const selectColor = (slugColor) => {
    setColor(slugColor)
    if (size && !isVariantInStock(product, slugColor, size)) setSize(null)
  }

  const handleAddToCart = () => {
    if (!canBuy) {
      notify('ابتدا رنگ و سایز موجود را انتخاب کنید')
      return
    }
    addItem(product, { color, size, qty })
    setQty(1)
    openCart()
  }

  return (
    <>
      <div className="container">
        <div style={{ paddingTop: 'clamp(18px, 2.4vw, 32px)' }}>
          <Breadcrumbs
            items={[
              { label: 'صفحه اصلی', to: '/' },
              { label: 'فروشگاه', to: '/shop' },
              ...(category ? [{ label: category.name, to: `/shop?category=${category.slug}` }] : []),
              { label: product.name },
            ]}
          />
        </div>

        <div className="pdp">
          <div className="pdp__gallery">
            <div className="pdp__main">
              <img src={product.images[activeImage]} alt={`${product.name} — تصویر ${activeImage + 1}`} />
            </div>
            <div className="pdp__thumbs" role="tablist" aria-label="تصاویر محصول">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  role="tab"
                  className="pdp__thumb"
                  aria-current={index === activeImage}
                  aria-label={`تصویر ${toFaDigits(index + 1)}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={image} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp__info">
            <div>
              <span className="pdp__category">{category?.name}</span>
              <h1 className="pdp__title">{product.name}</h1>
              <span className="pdp__subtitle">{product.englishName}</span>
            </div>

            <div className="pdp__rating">
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Icon
                    key={index}
                    name="star"
                    size={13}
                    filled={index < Math.round(product.rating)}
                  />
                ))}
              </span>
              <span>
                {toFaDigits(product.rating)} از ۵ · {toFaDigits(product.reviewCount)} نظر
              </span>
            </div>

            <div className="pdp__price">
              <Price product={product} />
              {product.price < product.regularPrice && (
                <span className="badge">
                  {toFaDigits(
                    Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100),
                  )}
                  ٪ تخفیف
                </span>
              )}
            </div>

            <p className="pdp__short">{product.shortDescription}</p>

            <div className="opt-group">
              <div className="opt-head">
                <strong>رنگ</strong>
                <span className="opt-value">
                  {color ? colorBySlug(color)?.name : 'انتخاب نشده'}
                </span>
              </div>
              <div className="swatches" role="group" aria-label="انتخاب رنگ">
                {product.colors.map((slugColor) => {
                  const swatch = colorBySlug(slugColor)
                  return (
                    <button
                      key={slugColor}
                      type="button"
                      className="swatch"
                      style={{ background: swatch?.hex }}
                      aria-pressed={color === slugColor}
                      aria-label={swatch?.name}
                      title={swatch?.name}
                      disabled={!colorAvailable(slugColor)}
                      onClick={() => selectColor(slugColor)}
                    />
                  )
                })}
              </div>
            </div>

            <div className="opt-group">
              <div className="opt-head">
                <strong>سایز</strong>
                <button type="button" className="link-quiet" onClick={() => setGuideOpen(true)}>
                  راهنمای سایزبندی
                </button>
              </div>
              <div className="sizes" role="group" aria-label="انتخاب سایز">
                {product.sizes.map((item) => {
                  const disabled =
                    !sizeAvailable(item) || (color ? !isVariantInStock(product, color, item) : false)
                  return (
                    <button
                      key={item}
                      type="button"
                      className="size-chip"
                      aria-pressed={size === item}
                      disabled={disabled}
                      onClick={() => setSize(item)}
                    >
                      {item === 'Free Size' ? 'فری سایز' : toFaDigits(item)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className={`stock-note ${stockMessage.warn ? 'stock-note--warn' : ''}`}>
              <span className="stock-note__dot" aria-hidden="true" />
              {stockMessage.text}
            </div>

            <div className="pdp__actions">
              <QuantityStepper value={qty} onChange={setQty} max={10} />
              <span style={{ alignSelf: 'center', fontSize: '0.78rem', color: 'var(--muted)' }}>
                {formatPrice(product.price * qty)}
              </span>
            </div>

            <div className="pdp__buy">
              <button
                type="button"
                className="btn btn--block"
                onClick={handleAddToCart}
                disabled={!canBuy}
              >
                افزودن به سبد خرید
              </button>
              <button
                type="button"
                className={`fav-square ${favorite ? 'is-active' : ''}`.trim()}
                aria-pressed={favorite}
                aria-label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                onClick={() => toggleFavorite(product.id)}
              >
                <Icon name="heart" size={20} filled={favorite} />
              </button>
            </div>

            <div className="trust-row">
              <div className="trust-item">
                <Icon name="truck" size={20} />
                <span>ارسال ۲ تا ۴ روز کاری</span>
              </div>
              <div className="trust-item">
                <Icon name="refresh" size={20} />
                <span>مرجوعی تا ۷ روز</span>
              </div>
              <div className="trust-item">
                <Icon name="shield" size={20} />
                <span>تضمین اصالت کالا</span>
              </div>
            </div>

            <div className="accordion">
              {ACCORDIONS.map((item) => {
                const expanded = openAccordion === item.key
                return (
                  <div className="acc-item" key={item.key}>
                    <button
                      type="button"
                      className="acc-trigger"
                      aria-expanded={expanded}
                      onClick={() => setOpenAccordion(expanded ? null : item.key)}
                    >
                      {item.label}
                      <Icon name="chevronDown" size={16} />
                    </button>
                    {expanded && (
                      <div className="acc-panel">
                        {item.key === 'description' && (
                          <>
                            {product.description.map((paragraph) => (
                              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                            ))}
                            <dl className="spec-list">
                              {product.specs.map((spec) => (
                                <div key={spec.label}>
                                  <dt>{spec.label}</dt>
                                  <dd>{spec.value}</dd>
                                </div>
                              ))}
                            </dl>
                          </>
                        )}
                        {item.key === 'fabric' && (
                          <>
                            <p>{product.fabric}</p>
                            <ul>
                              <li>پارچه‌ای با تنفس‌پذیری بالا و حس طبیعی روی پوست</li>
                              <li>رنگ‌بندی ثابت و مقاوم در برابر شستشوی مکرر</li>
                              <li>برش و دوخت کنترل‌شده در کارگاه‌های داخلی</li>
                            </ul>
                          </>
                        )}
                        {item.key === 'care' && (
                          <ul>
                            {product.care.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <p className="drawer__note">
              {productInStock(product)
                ? 'این محصول در چند رنگ و سایز موجود است؛ موجودی هر ترکیب جداگانه کنترل می‌شود.'
                : 'این محصول فعلاً ناموجود است.'}
            </p>
          </div>
        </div>
      </div>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="You may also like"
            title="محصولات مشابه"
            action={{ label: 'همه محصولات', to: '/shop' }}
          />
          <div className="p-grid">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 60}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/shop" className="link-arrow">
              ادامه خرید
              <Icon name="arrowLeft" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <SizeGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} numeric={numericSizes} />
    </>
  )
}
