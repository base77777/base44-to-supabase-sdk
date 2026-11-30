import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { mainNav, site } from '../../data/site'
import Icon from '../ui/Icon'

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('is-locked')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <div
      className={`mobile-menu ${open ? 'is-open' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-label="منوی موبایل"
    >
      <div className="mobile-menu__top">
        <Link to="/" className="logo" onClick={onClose}>
          <span className="logo__en">Cafe Lebas</span>
          <span className="logo__fa">کافه لباس</span>
        </Link>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن منو">
          <Icon name="close" size={22} />
        </button>
      </div>

      <nav className="mobile-menu__nav" aria-label="منوی موبایل">
        {mainNav.map((item, index) => (
          <Link
            key={item.label}
            to={item.to}
            onClick={onClose}
            style={{ transitionDelay: open ? `${90 + index * 45}ms` : '0ms' }}
          >
            {item.label}
            <Icon name="chevronLeft" size={16} />
          </Link>
        ))}
      </nav>

      <div className="mobile-menu__foot">
        <div className="mobile-menu__meta">
          <Link to="/account" onClick={onClose}>
            حساب کاربری
          </Link>
          <Link to="/favorites" onClick={onClose}>
            علاقه‌مندی‌ها
          </Link>
          <Link to="/track-order" onClick={onClose}>
            پیگیری سفارش
          </Link>
        </div>
        <a href={site.contact.phoneHref} className="btn btn--ghost btn--block">
          <Icon name="phone" size={18} />
          {site.contact.phone}
        </a>
      </div>
    </div>
  )
}
