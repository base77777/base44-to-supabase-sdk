import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import ProductCard from '../components/product/ProductCard'
import Reveal from '../components/ui/Reveal'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import { toFaDigits } from '../lib/format'

export default function Favorites() {
  const { favorites } = useStore()
  const items = products.filter((product) => favorites.includes(product.id))

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'علاقه‌مندی‌ها' }]} />
          <h1 className="page-head__title">علاقه‌مندی‌ها</h1>
          <p className="page-head__lede">
            {items.length > 0
              ? `${toFaDigits(items.length)} محصول در لیست علاقه‌مندی‌های شما ذخیره شده است.`
              : 'محصولات مورد علاقه‌تان را با قلب کنار هر محصول ذخیره کنید.'}
          </p>
        </div>
      </div>

      <div className="container page-body">
        {items.length === 0 ? (
          <div className="empty-state">
            <h3>لیست علاقه‌مندی‌ها خالی است</h3>
            <p>با انتخاب قلب روی هر محصول، آن را برای بعد ذخیره کنید.</p>
            <Link to="/shop" className="btn">
              مشاهده فروشگاه
            </Link>
          </div>
        ) : (
          <div className="p-grid">
            {items.map((product, index) => (
              <Reveal key={product.id} delay={index * 60}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
