import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { useStore } from '../context/StoreContext'
import { toFaDigits } from '../lib/format'

export default function Account() {
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const { favorites, cartCount } = useStore()

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setNotice('')
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.email.includes('@')) nextErrors.email = 'ایمیل معتبر وارد کنید.'
    if (form.password.length < 6) nextErrors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
    if (tab === 'register' && !form.name.trim()) nextErrors.name = 'نام خود را وارد کنید.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setNotice(
      'اطلاعات معتبر است. ورود واقعی پس از اتصال حساب‌های کاربری ووکامرس فعال می‌شود؛ در این نسخه نشست کاربری ساخته نمی‌شود.',
    )
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'حساب کاربری' }]} />
          <h1 className="page-head__title">حساب کاربری</h1>
          <p className="page-head__lede">
            سفارش‌ها، آدرس‌ها و علاقه‌مندی‌های خود را در یک‌جا مدیریت کنید.
          </p>
        </div>
      </div>

      <div className="container account-shell">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="ورود یا ثبت‌نام">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => {
                setTab('login')
                setNotice('')
              }}
            >
              ورود
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              onClick={() => {
                setTab('register')
                setNotice('')
              }}
            >
              ثبت‌نام
            </button>
          </div>

          <form onSubmit={submit} noValidate style={{ display: 'grid', gap: 14 }}>
            {tab === 'register' && (
              <label className="field">
                <span className="field__label">نام و نام خانوادگی</span>
                <input
                  className="input"
                  value={form.name}
                  onChange={(event) => setField('name', event.target.value)}
                  placeholder="مثلاً نگار احمدی"
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </label>
            )}
            <label className="field">
              <span className="field__label">ایمیل</span>
              <input
                className="input"
                type="email"
                value={form.email}
                onChange={(event) => setField('email', event.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
              />
              {errors.email && <span className="field__error">{errors.email}</span>}
            </label>
            <label className="field">
              <span className="field__label">رمز عبور</span>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={(event) => setField('password', event.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              />
              {errors.password && <span className="field__error">{errors.password}</span>}
            </label>
            <button type="submit" className="btn btn--block">
              {tab === 'login' ? 'ورود به حساب' : 'ساخت حساب'}
            </button>
            {notice && <p className="form-note">{notice}</p>}
            <p className="summary__note">
              حساب کاربری به سرویس مشتریان ووکامرس متصل خواهد شد؛ اطلاعات این فرم ذخیره نمی‌شود.
            </p>
          </form>
        </div>

        <div className="account-panels">
          <div className="account-panel">
            <h3>سفارش‌های من</h3>
            <p>پس از ورود، تاریخچه سفارش‌ها و وضعیت ارسال هر سفارش اینجا نمایش داده می‌شود.</p>
            <Link to="/track-order" className="link-quiet">
              پیگیری سفارش بدون ورود
            </Link>
          </div>
          <div className="account-panel">
            <h3>علاقه‌مندی‌ها</h3>
            <p>
              {favorites.length > 0
                ? `${toFaDigits(favorites.length)} محصول ذخیره شده است.`
                : 'هنوز محصولی ذخیره نکرده‌اید.'}
            </p>
            <Link to="/favorites" className="link-quiet">
              مشاهده لیست علاقه‌مندی‌ها
            </Link>
          </div>
          <div className="account-panel">
            <h3>سبد خرید</h3>
            <p>
              {cartCount > 0
                ? `${toFaDigits(cartCount)} کالا در سبد خرید شماست.`
                : 'سبد خرید شما خالی است.'}
            </p>
            <Link to="/cart" className="link-quiet">
              مشاهده سبد خرید
            </Link>
          </div>
          <div className="account-panel">
            <h3>پشتیبانی</h3>
            <p>برای مشاوره اندازه یا پیگیری سفارش، با تیم کافه لباس در تماس باشید.</p>
            <Link to="/contact" className="link-quiet">
              <Icon name="mail" size={14} /> تماس با پشتیبانی
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
