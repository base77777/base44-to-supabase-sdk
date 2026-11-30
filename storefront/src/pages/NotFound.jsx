import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'

export default function NotFound() {
  return (
    <div className="container page-body">
      <div className="empty-state">
        <span className="eyebrow">۴۰۴</span>
        <h3>این صفحه پیدا نشد</h3>
        <p>ممکن است آدرس تغییر کرده باشد یا محصول از کالکشن حذف شده باشد.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn btn--sm">
            صفحه اصلی
          </Link>
          <Link to="/shop" className="btn btn--ghost btn--sm">
            فروشگاه
            <Icon name="arrowLeft" size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
