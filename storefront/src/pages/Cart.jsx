import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import Modal from '../components/ui/Modal'
import { useStore } from '../context/StoreContext'
import { colorBySlug } from '../data/colors'
import { formatPrice, toFaDigits } from '../lib/format'

const FREE_SHIPPING = 2000000
const SHIPPING_COST = 49000

export default function Cart() {
  const { cart, updateQty, removeItem, clearCart, subtotal, cartCount } = useStore()
  const [noticeOpen, setNoticeOpen] = useState(false)

  const shipping = cart.length === 0 ? 0 : subtotal >= FREE_SHIPPING ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'سبد خرید' }]} />
          <h1 className="page-head__title">سبد خرید</h1>
          <p className="page-head__lede">
            {cartCount > 0
              ? `${toFaDigits(cartCount)} کالا در سبد شما قرار دارد.`
              : 'سبد خرید شما در حال حاضر خالی است.'}
          </p>
        </div>
      </div>

      <div className="container cart-layout">
        <div>
          {cart.length === 0 ? (
            <div className="empty-state">
              <h3>هنوز چیزی انتخاب نکرده‌اید</h3>
              <p>کالکشن جاری کافه لباس را ببینید و اولین انتخاب خود را ثبت کنید.</p>
              <Link to="/shop" className="btn">
                مشاهده فروشگاه
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-rows">
                {cart.map((item) => {
                  const color = colorBySlug(item.color)
                  return (
                    <div className="cart-row" key={item.key}>
                      <Link to={`/product/${item.slug}`} className="cart-row__media">
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </Link>
                      <div>
                        <Link to={`/product/${item.slug}`} className="cart-row__name">
                          {item.name}
                        </Link>
                        <div className="cart-row__meta">
                          <span>
                            <i style={{ background: color?.hex }} />
                            {color?.name}
                          </span>
                          <span>سایز {item.size === 'Free Size' ? 'فری' : toFaDigits(item.size)}</span>
                        </div>
                        <div className="cart-row__foot">
                          <div className="qty" style={{ height: 40 }} role="group" aria-label={`تعداد ${item.name}`}>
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
                          <button type="button" className="cart-line__remove" onClick={() => removeItem(item.key)}>
                            حذف از سبد
                          </button>
                        </div>
                      </div>
                      <div className="cart-row__price">
                        {formatPrice(item.price * item.qty)}
                        <small>{formatPrice(item.price)} × {toFaDigits(item.qty)}</small>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div style={{ display: 'flex', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn--ghost btn--sm">
                  ادامه خرید
                </Link>
                <button type="button" className="cart-line__remove" onClick={clearCart} style={{ fontSize: '0.78rem' }}>
                  خالی کردن سبد
                </button>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <aside className="summary" aria-label="خلاصه سفارش">
            <h2 className="summary__title">خلاصه سفارش</h2>
            <div className="summary__row">
              <span>تعداد کالاها</span>
              <span>{toFaDigits(cartCount)} عدد</span>
            </div>
            <div className="summary__row">
              <span>جمع کالاها</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary__row">
              <span>هزینه ارسال</span>
              <span>{shipping === 0 ? 'رایگان' : formatPrice(shipping)}</span>
            </div>
            <div className="summary__row summary__row--total">
              <span>مبلغ نهایی</span>
              <span>{formatPrice(total)}</span>
            </div>
            {shipping > 0 && (
              <p className="summary__note">
                با خرید {formatPrice(FREE_SHIPPING - subtotal)} دیگر، ارسال سفارش شما رایگان می‌شود.
              </p>
            )}
            <button type="button" className="btn btn--block" onClick={() => setNoticeOpen(true)}>
              ادامه فرآیند خرید
            </button>
            <p className="summary__note">
              پرداخت آنلاین پس از اتصال درگاه بانکی فعال می‌شود؛ هیچ سفارش واقعی ثبت نمی‌شود.
            </p>
          </aside>
        )}
      </div>

      <Modal open={noticeOpen} onClose={() => setNoticeOpen(false)} title="درگاه پرداخت متصل نیست">
        <p style={{ fontSize: '0.88rem', lineHeight: 2, color: 'var(--ink-soft)' }}>
          این نسخه از فروشگاه، پیش‌نمایش طراحی و معماری کافه لباس است. برای ثبت سفارش واقعی، ابتدا
          درگاه پرداخت (زرین‌پال، آیدی‌پی یا درگاه ووکامرس) باید متصل و تنظیم شود.
        </p>
        <p style={{ fontSize: '0.84rem', lineHeight: 2, color: 'var(--muted)' }}>
          اطلاعات سبد خرید شما در همین مرورگر حفظ می‌شود و با اتصال درگاه، همین مسیر تا پرداخت ادامه
          پیدا می‌کند.
        </p>
        <div style={{ display: 'grid', gap: 10 }}>
          <Link to="/contact" className="btn btn--block" onClick={() => setNoticeOpen(false)}>
            گفتگو با پشتیبانی
          </Link>
          <button type="button" className="btn btn--ghost btn--block" onClick={() => setNoticeOpen(false)}>
            بازگشت به سبد
          </button>
        </div>
      </Modal>
    </>
  )
}
