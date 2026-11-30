import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { formatPrice } from '../lib/format'

const methods = [
  {
    icon: 'truck',
    title: 'پیک تهران',
    text: 'ارسال در همان روز برای سفارش‌های ثبت‌شده تا ساعت ۱۲.',
    price: formatPrice(49000),
  },
  {
    icon: 'package',
    title: 'پست پیشتاز',
    text: 'ارسال به تمام شهرهای ایران، ۲ تا ۴ روز کاری.',
    price: formatPrice(65000),
  },
  {
    icon: 'shield',
    title: 'ارسال رایگان',
    text: 'برای سفارش‌های بالای ۲٫۰۰۰٫۰۰۰ تومان در سراسر کشور.',
    price: 'رایگان',
  },
]

const steps = [
  { title: 'ثبت سفارش', text: 'پس از تکمیل سبد خرید و پرداخت، سفارش شما ثبت می‌شود.' },
  { title: 'بسته‌بندی', text: 'کالاها در بسته‌بندی پارچه‌ای کافه لباس و با کارت تشکر آماده می‌شوند.' },
  { title: 'تحویل به پست', text: 'کد رهگیری حداکثر تا ۲۴ ساعت کاری برای شما پیامک می‌شود.' },
  { title: 'دریافت', text: 'سفارش با کد رهگیری قابل پیگیری است و در محل تحویل داده می‌شود.' },
]

export default function Shipping() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'روش‌های ارسال' }]} />
          <h1 className="page-head__title">روش‌های ارسال</h1>
          <p className="page-head__lede">
            سفارش‌ها با بسته‌بندی محافظ و امکان پیگیری، در سریع‌ترین زمان به دست شما می‌رسند.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="info-grid" style={{ marginBottom: 'clamp(36px, 5vw, 64px)' }}>
          {methods.map((method) => (
            <div className="info-card" key={method.title}>
              <Icon name={method.icon} size={22} />
              <h3>{method.title}</h3>
              <p>{method.text}</p>
              <strong style={{ fontSize: '0.9rem' }}>{method.price}</strong>
            </div>
          ))}
        </div>

        <div className="steps">
          {steps.map((step, index) => (
            <div className="step" key={step.title}>
              <span className="step__num">۰{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="lede" style={{ marginTop: 32, maxWidth: 640 }}>
          هزینه‌های ارسال در این نسخه‌ی نمایشی تقریبی است و پس از اتصال به ووکامرس از تنظیمات حمل‌ونقل
          فروشگاه خوانده می‌شود.
        </p>
      </div>
    </>
  )
}
