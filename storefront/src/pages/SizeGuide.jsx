import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { BOTTOM_SIZE_GUIDE, SIZE_GUIDE } from '../data/colors'

const tips = [
  { icon: 'ruler', title: 'دور سینه', text: 'متر را از برجسته‌ترین نقطه‌ی سینه، موازی با زمین دور بزنید.' },
  { icon: 'ruler', title: 'دور کمر', text: 'باریک‌ترین قسمت کمر، معمولاً چند سانتی‌متر بالاتر از ناف.' },
  { icon: 'ruler', title: 'دور باسن', text: 'پهن‌ترین قسمت باسن را اندازه بگیرید؛ متر نباید کشیده شود.' },
]

export default function SizeGuide() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'راهنمای سایزبندی' }]} />
          <h1 className="page-head__title">راهنمای سایزبندی</h1>
          <p className="page-head__lede">
            اندازه‌ها بر حسب سانتی‌متر است. اگر بین دو سایز هستید، سایز بزرگ‌تر را انتخاب کنید.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="split-page">
          <div>
            <h2 className="section-title" style={{ fontSize: '1.15rem', marginBottom: 14 }}>
              بالاتنه (مانتو، شومیز، بافت)
            </h2>
            <table className="size-table size-guide-table">
              <thead>
                <tr>
                  <th>سایز</th>
                  <th>دور سینه</th>
                  <th>دور کمر</th>
                  <th>دور باسن</th>
                  <th>قد آستین</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}</td>
                    <td>{row.bust}</td>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                    <td>{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h2 className="section-title" style={{ fontSize: '1.15rem', marginBottom: 14 }}>
              پایین‌تنه (شلوار، دامن)
            </h2>
            <table className="size-table size-guide-table">
              <thead>
                <tr>
                  <th>سایز</th>
                  <th>دور کمر</th>
                  <th>دور باسن</th>
                  <th>قد</th>
                </tr>
              </thead>
              <tbody>
                {BOTTOM_SIZE_GUIDE.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}</td>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                    <td>{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="info-grid" style={{ marginTop: 'clamp(36px, 5vw, 64px)' }}>
          {tips.map((tip) => (
            <div className="info-card" key={tip.title}>
              <Icon name={tip.icon} size={22} />
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </div>
          ))}
        </div>

        <p className="lede" style={{ marginTop: 32, maxWidth: 640 }}>
          اندازه‌های ذکرشده تقریبی است و ممکن است بین مدل‌ها تا ۲ سانتی‌متر تفاوت داشته باشد. برای
          مشاوره‌ی دقیق، با پشتیبانی کافه لباس در تماس باشید.
        </p>
      </div>
    </>
  )
}
