import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { site } from '../data/site'
import { toFaDigits } from '../lib/format'

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=1200&q=80'
const STUDIO_IMAGE =
  'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=1200&q=80'

const values = [
  {
    icon: 'sparkle',
    title: 'طراحی آرام',
    text: 'خط‌های ساده، رنگ‌های خنثی و برش‌هایی که سال‌ها مد نمی‌شوند و از مد نمی‌افتند.',
  },
  {
    icon: 'shield',
    title: 'پارچه‌ی باکیفیت',
    text: 'لینن، پنبه و پشم مرینو؛ پارچه‌هایی که هم تنفس می‌کنند و هم دوام دارند.',
  },
  {
    icon: 'package',
    title: 'تولید محدود',
    text: 'هر کالکشن در تعداد محدود تولید می‌شود تا کیفیت هر تکه به‌دقت کنترل شود.',
  },
]

export default function About() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'درباره ما' }]} />
          <h1 className="page-head__title">درباره کافه لباس</h1>
          <p className="page-head__lede">{site.slogan}</p>
        </div>
      </div>

      <div className="container page-body">
        <div className="about-split" style={{ marginBottom: 'clamp(40px, 6vw, 80px)' }}>
          <Reveal>
            <div className="about-split__media">
              <img src={ABOUT_IMAGE} alt="استایل کافه لباس" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-split__body">
              <span className="eyebrow">Since 2014</span>
              <h2 className="section-title">از یک بوتیک کوچک تا یک برند</h2>
              <p className="lede">
                کافه لباس با یک اتاق کوچک در تهران شروع شد؛ جایی که هر مشتری با یک فنجان قهوه
                و وقت کافی برای انتخاب، لباسش را پیدا می‌کرد. همان آرامش، امروز به فروشگاه آنلاین ما
                منتقل شده است.
              </p>
              <p className="lede">
                ما لباس را کالای مصرفی نمی‌بینیم؛ آن را بخشی از روایت روزمره‌ی شما می‌دانیم. به همین
                دلیل در انتخاب پارچه، اندازه و دوخت، سخت‌گیر هستیم.
              </p>
              <div className="about-stats">
                <div>
                  <strong>{toFaDigits(12)}</strong>
                  <span>سال تجربه</span>
                </div>
                <div>
                  <strong>{toFaDigits(38)}هزار</strong>
                  <span>مشتری</span>
                </div>
                <div>
                  <strong>{toFaDigits(96)}٪</strong>
                  <span>رضایت خرید</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="info-grid" style={{ marginBottom: 'clamp(40px, 6vw, 80px)' }}>
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 80}>
              <div className="info-card">
                <Icon name={value.icon} size={22} />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="about-split">
          <Reveal>
            <div className="about-split__body">
              <span className="eyebrow">Our atelier</span>
              <h2 className="section-title">پشت هر دوخت</h2>
              <p className="lede">
                هر نمونه قبل از تولید انبوه، روی اندام واقعی تست می‌شود. الگوها تا زمانی اصلاح
                می‌شوند که فرم نهایی، همان چیزی باشد که در ذهن داشتیم.
              </p>
              <p className="lede">
                خیاط‌های ما سال‌هاست با کافه لباس همکاری می‌کنند؛ همین پیوستگی است که کیفیت دوخت را
                ثابت نگه می‌دارد.
              </p>
              <div>
                <Link to="/contact" className="btn btn--ghost">
                  تماس با ما
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-split__media">
              <img src={STUDIO_IMAGE} alt="کارگاه دوخت کافه لباس" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  )
}
