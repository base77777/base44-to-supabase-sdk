import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, countForCategory } from '../data/categories'
import { products } from '../data/products'
import { site } from '../data/site'
import { toFaDigits } from '../lib/format'
import ProductCard from '../components/product/ProductCard'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=2000&q=80'
const EDITORIAL_NEW =
  'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=1400&q=80'
const EDITORIAL_SALE =
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80'
const SALE_IMAGE =
  'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=1400&q=80'
const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=80'

const uspItems = [
  { icon: 'truck', label: 'ارسال رایگان بالای ۲ میلیون تومان' },
  { icon: 'shield', label: 'پرداخت امن از طریق درگاه بانکی' },
  { icon: 'refresh', label: 'مرجوعی آسان تا ۷ روز' },
  { icon: 'sparkle', label: 'پشتیبانی شخصی در ساعات کاری' },
]

export default function Home() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined
    let frame = 0
    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => setOffset(Math.min(window.scrollY, 700)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const bestSellers = products.filter((product) => product.isBestSeller).slice(0, 4)
  const newest = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)
  const featured = products.filter((product) => product.isFeatured).slice(0, 4)

  return (
    <>
      {/* ۱ — بنر اصلی */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media">
          <img
            src={HERO_IMAGE}
            alt="مدل‌های کافه لباس با کالکشن تابستان"
            style={{ transform: `translate3d(0, ${offset * 0.05}px, 0) scale(1.08)` }}
          />
        </div>
        <div className="hero__ghost" aria-hidden="true" style={{ transform: `translate3d(0, ${offset * 0.16}px, 0)` }}>
          CAFE LEBAS
        </div>
        <div className="container">
          <div className="hero__inner">
            <span className="hero__label">کالکشن تابستان ۱۴۰۴</span>
            <h1 className="hero__title" id="hero-title">
              استایل جدیدت را کشف کن
            </h1>
            <span className="hero__script">{site.slogan}</span>
            <p className="hero__text">
              جدیدترین ترندهای دنیای مد، انتخابی برای زیبایی و اعتمادبه‌نفس تو.
            </p>
            <div className="hero__actions">
              <Link to="/shop" className="btn btn--outline-light">
                مشاهده کالکشن
              </Link>
              <Link to="/shop?new=1" className="link-arrow" style={{ color: 'var(--cream)', borderColor: 'rgba(247,241,235,.5)' }}>
                تازه‌ها
                <Icon name="arrowLeft" size={16} />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span />
          SCROLL
        </div>
      </section>

      {/* نوار مزیت‌ها */}
      <div className="usp">
        <div className="container">
          <div className="usp__grid">
            {uspItems.map((item) => (
              <div className="usp__item" key={item.label}>
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ۳ — دسته‌بندی محصولات */}
      <section className="section" id="categories" aria-labelledby="categories-title">
        <div className="container">
          <SectionHeading
            eyebrow="Shop by category"
            title="دسته‌بندی محصولات"
            text="از مانتوهای روزمره تا ست‌های مجلسی؛ هر دسته با دقتی جداگانه انتخاب شده است."
            action={{ label: 'همه محصولات', to: '/shop' }}
          />
          <div className="cat-grid">
            {categories.map((category, index) => (
              <Reveal
                as={Link}
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="cat-tile"
                delay={(index % 4) * 70}
              >
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="cat-tile__body">
                  <span className="cat-tile__en">{category.english}</span>
                  <span className="cat-tile__name">{category.name}</span>
                  <span className="cat-tile__link">
                    {toFaDigits(countForCategory(category.slug))} محصول
                    <Icon name="arrowLeft" size={14} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ۴ — پرفروش‌ترین‌ها */}
      <section className="section section--cream" aria-labelledby="bestsellers-title">
        <div className="container">
          <SectionHeading
            eyebrow="Best sellers"
            title="پرفروش‌ترین‌ها"
            text="انتخاب مشتریان کافه لباس در فصل جاری."
            action={{ label: 'مشاهده همه', to: '/shop?sort=bestseller' }}
          />
          <div className="p-grid">
            {bestSellers.map((product, index) => (
              <Reveal key={product.id} delay={index * 60}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ۵ — کالکشن جدید */}
      <section className="section" aria-labelledby="collection-title">
        <div className="container">
          <SectionHeading
            eyebrow="New collection"
            title="کالکشن جدید"
            text="خط‌های ساده، پارچه‌های طبیعی و رنگ‌هایی که در گذر فصل‌ها می‌مانند."
          />
          <div className="editorial">
            <Reveal>
              <Link to="/shop?new=1" className="editorial__card editorial__card--tall">
                <img src={EDITORIAL_NEW} alt="کالکشن جدید کافه لباس" loading="lazy" />
                <div className="editorial__body">
                  <span className="editorial__en">New Collection</span>
                  <h3 className="editorial__title">تازه‌ترین‌ها رسیدند</h3>
                  <p className="editorial__text">
                    کالکشن پاییزه با تمرکز بر بافت‌های نرم و برش‌های آرام.
                  </p>
                  <span className="editorial__cta">
                    مشاهده کالکشن
                    <Icon name="arrowLeft" size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <Link to="/shop?sale=1" className="editorial__card editorial__card--soft">
                <img src={EDITORIAL_SALE} alt="تخفیف ویژه کافه لباس" loading="lazy" />
                <div className="editorial__body">
                  <span className="editorial__en">Don’t miss out</span>
                  <h3 className="editorial__title">فرصت را از دست نده</h3>
                  <p className="editorial__text">
                    بخشی از کالکشن با تخفیف محدود عرضه شده است؛ تا پایان موجودی.
                  </p>
                  <span className="editorial__cta">
                    تخفیف‌ها
                    <Icon name="arrowLeft" size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ۶ — بنر تخفیف ویژه */}
      <section className="section--tight" aria-labelledby="sale-title">
        <div className="container">
          <div className="sale-banner">
            <div className="sale-banner__media">
              <img src={SALE_IMAGE} alt="" loading="lazy" />
            </div>
            <div className="sale-banner__body">
              <span className="eyebrow eyebrow--light">Private sale</span>
              <div className="sale-banner__discount">
                <strong>۳۵٪</strong>
                <span>تخفیف منتخب</span>
              </div>
              <h2 className="sale-banner__title" id="sale-title">
                تخفیف ویژه کالکشن پاییزه
              </h2>
              <p className="sale-banner__text">
                تعداد محدودی از مانتوها، بافت‌ها و ست‌های زنانه با تخفیف تا ۳۵ درصد عرضه شده‌اند.
              </p>
              <div>
                <Link to="/shop?sale=1" className="btn btn--light">
                  مشاهده تخفیف‌ها
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۷ — محصولات منتخب */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            eyebrow="Curated selection"
            title="محصولات منتخب"
            text="انتخاب سردبیر کافه لباس از میان کالکشن جاری."
            action={{ label: 'فروشگاه', to: '/shop' }}
          />
          <div className="p-grid">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 60}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ۸ — درباره کافه لباس */}
      <section className="section section--cream" aria-labelledby="about-title">
        <div className="container">
          <div className="about-split">
            <Reveal>
              <div className="about-split__media">
                <img src={ABOUT_IMAGE} alt="استودیوی کافه لباس" loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="about-split__body">
                <span className="eyebrow">Our story</span>
                <h2 className="section-title" id="about-title">
                  درباره کافه لباس
                </h2>
                <p className="lede">
                  کافه لباس از یک ایده‌ی ساده شروع شد: لباس‌هایی که سال‌ها بمانند و هر بار پوشیدنشان
                  حس خوبی بسازند. ما به پارچه اهمیت می‌دهیم، به دوخت و به اندازه‌ای که درست بنشیند.
                </p>
                <p className="lede">
                  هر کالکشن در تعداد محدود تولید می‌شود تا کیفیت هر تکه بررسی شود و استایل شما
                  تکرارشدنی نباشد.
                </p>
                <div className="about-stats">
                  <div>
                    <strong>{toFaDigits(12)}</strong>
                    <span>سال تجربه در پوشاک</span>
                  </div>
                  <div>
                    <strong>{toFaDigits(38)}هزار</strong>
                    <span>مشتری وفادار</span>
                  </div>
                  <div>
                    <strong>{toFaDigits(14)}</strong>
                    <span>کالکشن اختصاصی</span>
                  </div>
                </div>
                <div>
                  <Link to="/about" className="btn btn--ghost">
                    داستان ما
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ۹ — عضویت در خبرنامه */}
      <Newsletter />
    </>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="container newsletter__inner">
        <div className="section-head__text">
          <span className="eyebrow">Newsletter</span>
          <h2 className="section-title" id="newsletter-title">
            عضو کافه لباس شو
          </h2>
          <p className="lede">
            اولین نفر از کالکشن‌های جدید، تخفیف‌های خصوصی و نکته‌های استایل باخبر شو.
          </p>
        </div>
        <div>
          {done ? (
            <p className="newsletter__success">
              <Icon name="check" size={18} /> عضویت شما با موفقیت ثبت شد.
            </p>
          ) : (
            <form
              className="newsletter__form"
              onSubmit={(event) => {
                event.preventDefault()
                if (!email.trim()) return
                setDone(true)
                setEmail('')
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ایمیل خود را وارد کنید"
                aria-label="ایمیل برای عضویت در خبرنامه"
                required
              />
              <button type="submit" className="btn">
                عضویت
              </button>
            </form>
          )}
          <p className="newsletter__note">با عضویت، قوانین حریم خصوصی کافه لباس را می‌پذیرید.</p>
        </div>
      </div>
    </section>
  )
}
