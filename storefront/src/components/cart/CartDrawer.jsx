import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { colorBySlug } from '../../data/colors'
import { products } from '../../data/products'
import { formatPrice, toFaDigits } from '../../lib/format'
import Icon from '../ui/Icon'

const FREE_SHIPPING = 2000000

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, updateQty, removeItem, subtotal, cartCount } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!cartOpen) return undefined
    document.body.classList.add('is-locked')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [cartOpen, closeCart])

  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const suggestions = products.filter((product) => product.category === 'accessory').slice(0, 2)

  const goTo = (path) => {
    closeCart()
    navigate(path)
  }

  return (
    <>
      <div
        className={`scrim ${cartOpen ? 'is-open' : ''}`.trim()}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`drawer ${cartOpen ? 'is-open' : ''}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
      >
        <div className="drawer__head">
          <h2 className="drawer__title">
            سبد خرید <span>({toFaDigits(cartCount)} کالا)</span>
          </h2>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="بستن سبد خرید">
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="drawer__body">
          {cart.length === 0 && (
            <div className="empty-state" style={{ border: 0, background: 'transparent' }}>
              <h3>سبد خرید خالی است</h3>
              <p>کالکشن تازه رسیده را ببینید و استایل خودتان را بسازید.</p>
              <button type="button" className="btn btn--sm" onClick={() => goTo('/shop')}>
                مشاهده فروشگاه
              </button>
            </div>
          )}

          {cart.map((item) => {
            const color = colorBySlug(item.color)
            return (
              <div className="cart-line" key={item.key}>
                <Link to={`/product/${item.slug}`} className="cart-line__media" onClick={closeCart}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                </Link>
                <div>
                  <Link to={`/product/${item.slug}`} className="cart-line__name" onClick={closeCart}>
                    {item.name}
                  </Link>
                  <div className="cart-line__meta">
                    <span>
                      <i style={{ background: color?.hex }} />
                      {color?.name}
                    </span>
                    <span>سایز {item.size}</span>
                  </div>
                  <div className="cart-line__price">{formatPrice(item.price * item.qty)}</div>
                  <div className="cart-row__foot">
                    <div className="qty" style={{ height: 38 }} role="group" aria-label={`تعداد ${item.name}`}>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty + 1)}
                        disabled={item.qty >= 10}
                        aria-label="افزایش تعداد"
                      >
                        <Icon name="plus" size={14} />
                      </button>
                      <output>{toFaDigits(item.qty)}</output>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label="کاهش تعداد"
                      >
                        <Icon name="minus" size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-line__remove"
                      onClick={() => removeItem(item.key)}
                    >
                      حذف
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="cart-line__remove"
                  onClick={() => removeItem(item.key)}
                  aria-label={`حذف ${item.name}`}
                >
                  <Icon name="trash" size={16} />
                </button>
              </div>
            )
          })}

          {cart.length > 0 && suggestions.length > 0 && (
            <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
              <span className="eyebrow">استایل را کامل کن</span>
              {suggestions.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={closeCart}
                  style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                >
                  <img
                    src={product.images[0]}
                    alt=""
                    style={{ width: 54, height: 68, objectFit: 'cover', background: 'var(--cream-deep)' }}
                  />
                  <span style={{ display: 'grid', gap: 2 }}>
                    <span style={{ fontSize: '0.84rem' }}>{product.name}</span>
                    <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                      {formatPrice(product.price)}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer__foot">
            <div className="drawer__row">
              <span>جمع کالاها</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="drawer__row">
              <span>ارسال</span>
              <span>{remaining === 0 ? 'رایگان' : 'در مرحله پرداخت محاسبه می‌شود'}</span>
            </div>
            <div className="drawer__row drawer__row--total">
              <span>مبلغ قابل پرداخت</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {remaining > 0 && (
              <p className="drawer__note">
                {formatPrice(remaining)} تا ارسال رایگان باقی مانده است.
              </p>
            )}
            <button type="button" className="btn btn--block" onClick={() => goTo('/cart')}>
              مشاهده سبد و ادامه خرید
            </button>
            <button type="button" className="btn btn--ghost btn--block" onClick={closeCart}>
              ادامه خرید
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
