import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('')
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState(null)

  const submit = (event) => {
    event.preventDefault()
    setResult({ status: 'not-found' })
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'پیگیری سفارش' }]} />
          <h1 className="page-head__title">پیگیری سفارش</h1>
          <p className="page-head__lede">
            شماره سفارش و شماره تماس ثبت‌شده را وارد کنید تا وضعیت ارسال را ببینید.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <form className="track-form" onSubmit={submit}>
          <label className="field">
            <span className="field__label">شماره سفارش</span>
            <input
              className="input"
              value={orderId}
              onChange={(event) => setOrderId(event.target.value)}
              placeholder="مثلاً CL-۱۴۰۴۰۸۱۲"
              required
            />
          </label>
          <label className="field">
            <span className="field__label">شماره تماس</span>
            <input
              className="input"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              inputMode="tel"
              required
            />
          </label>
          <button type="submit" className="btn btn--block">
            پیگیری سفارش
          </button>

          {result?.status === 'not-found' && (
            <div className="form-note">
              <strong>سفارشی با این مشخصات پیدا نشد.</strong> در این نسخه‌ی نمایشی هیچ سفارشی ثبت
              نمی‌شود؛ پس از اتصال ووکامرس، وضعیت سفارش‌ها از سامانه‌ی فروشگاه خوانده می‌شود.
            </div>
          )}
        </form>

        <div className="info-grid" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
          <div className="info-card">
            <Icon name="package" size={22} />
            <h3>کد رهگیری</h3>
            <p>پس از تحویل سفارش به پست، کد رهگیری برای شما پیامک می‌شود.</p>
          </div>
          <div className="info-card">
            <Icon name="clock" size={22} />
            <h3>زمان تحویل</h3>
            <p>تحویل در تهران ۱ تا ۲ روز کاری و در سایر شهرها ۲ تا ۴ روز کاری است.</p>
          </div>
          <div className="info-card">
            <Icon name="phone" size={22} />
            <h3>نیاز به کمک دارید؟</h3>
            <p>
              <Link to="/contact" className="link-quiet">
                با پشتیبانی کافه لباس تماس بگیرید
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
