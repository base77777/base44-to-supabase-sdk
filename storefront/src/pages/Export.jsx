import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { products } from '../data/products'
import { toFaDigits } from '../lib/format'
import { buildWooCommerceCsv, downloadCsv } from '../lib/woocommerce'
import { useStore } from '../context/StoreContext'

const mapping = [
  ['id / sku', 'ID / SKU'],
  ['name / englishName', 'Name'],
  ['regularPrice / price', 'Regular price / Sale price'],
  ['category', 'Categories'],
  ['images[]', 'Images'],
  ['variants[color × size]', 'Type: variation + Attribute 1/2'],
  ['shortDescription / description', 'Short description / Description'],
]

export default function Export() {
  const { notify } = useStore()
  const csv = buildWooCommerceCsv()
  const preview = csv.split('\r\n').slice(0, 3).join('\n')
  const variations = products.reduce((sum, product) => sum + product.variants.length, 0)

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'خروجی محصولات' }]} />
          <h1 className="page-head__title">خروجی محصولات برای ووکامرس</h1>
          <p className="page-head__lede">
            داده‌های نمونه به‌صورت مستقل از ظاهر نگهداری می‌شوند و در قالب CSV قابل ورود به
            WooCommerce هستند.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="export-card">
          <div className="export-stats">
            <div>
              <strong>{toFaDigits(products.length)}</strong>
              <span>محصول</span>
            </div>
            <div>
              <strong>{toFaDigits(variations)}</strong>
              <span>واریاسیون (رنگ × سایز)</span>
            </div>
            <div>
              <strong>{toFaDigits(8)}</strong>
              <span>دسته‌بندی</span>
            </div>
          </div>

          <p className="lede">
            فایل خروجی شامل یک ردیف برای هر محصول متغیر و یک ردیف برای هر ترکیب رنگ و سایز است؛ دقیقاً
            همان ساختاری که ابزار ورود محصول ووکامرس انتظار دارد.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                downloadCsv()
                notify('فایل CSV آماده دانلود شد')
              }}
            >
              <Icon name="package" size={18} />
              دانلود فایل CSV
            </button>
            <a className="btn btn--ghost" href="/shop">
              بازگشت به فروشگاه
            </a>
          </div>

          <div>
            <span className="eyebrow">نمونه خروجی</span>
            <pre className="csv-preview" style={{ marginTop: 10 }}>
              {preview}
            </pre>
          </div>

          <div>
            <span className="eyebrow">نقشه‌ی تبدیل</span>
            <table className="size-table" style={{ marginTop: 10 }}>
              <thead>
                <tr>
                  <th>فیلد داخلی</th>
                  <th>ستون ووکامرس</th>
                </tr>
              </thead>
              <tbody>
                {mapping.map(([from, to]) => (
                  <tr key={from}>
                    <td>{from}</td>
                    <td>{to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="form-note">
            قیمت‌ها به تومان و بدون جداکننده در فایل نوشته می‌شوند. پیش از ورود به ووکامرس، واحد پول
            فروشگاه را روی تومان (IRT) تنظیم کنید.
          </p>
        </div>
      </div>
    </>
  )
}
