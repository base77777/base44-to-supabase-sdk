import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { mainNav } from '../../data/site'
import { useStore } from '../../context/StoreContext'
import { toFaDigits } from '../../lib/format'
import Icon from '../ui/Icon'
import AnnouncementBar from './AnnouncementBar'
import MobileMenu from './MobileMenu'
import SearchPanel from './SearchPanel'

const isNavActive = (to, location) => {
  const [path, query] = to.split('?')
  if (query) {
    if (location.pathname !== path) return false
    const current = new URLSearchParams(location.search)
    const target = new URLSearchParams(query)
    return [...target.keys()].every((key) => current.get(key) === target.get(key))
  }
  if (path === '/') return location.pathname === '/' && !location.hash
  return location.pathname === path
}

export default function Header() {
  const { cartCount, favorites, openCart } = useStore()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search, location.hash])

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
        <AnnouncementBar />
        <div className="container header__inner">
          <button
            type="button"
            className="icon-btn header__burger"
            onClick={() => setMenuOpen(true)}
            aria-label="باز کردن منو"
            aria-expanded={menuOpen}
          >
            <Icon name="menu" size={22} />
          </button>

          <Link to="/" className="logo" aria-label="کافه لباس — صفحه اصلی">
            <span className="logo__en">Cafe Lebas</span>
            <span className="logo__fa">کافه لباس</span>
          </Link>

          <nav className="main-nav" aria-label="منوی اصلی">
            <ul>
              {mainNav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={isNavActive(item.to, location) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="icon-btn icon-btn--search"
              onClick={() => setSearchOpen(true)}
              aria-label="جستجوی محصولات"
            >
              <Icon name="search" />
            </button>
            <Link className="icon-btn icon-btn--account" to="/account" aria-label="حساب کاربری">
              <Icon name="user" />
            </Link>
            <Link
              className="icon-btn icon-btn--fav"
              to="/favorites"
              aria-label={`علاقه‌مندی‌ها (${toFaDigits(favorites.length)} محصول)`}
            >
              <Icon name="heart" />
              {favorites.length > 0 && (
                <span className="icon-btn__count">{toFaDigits(favorites.length)}</span>
              )}
            </Link>
            <button
              type="button"
              className="icon-btn"
              onClick={openCart}
              aria-label={`سبد خرید (${toFaDigits(cartCount)} کالا)`}
            >
              <Icon name="bag" />
              {cartCount > 0 && <span className="icon-btn__count">{toFaDigits(cartCount)}</span>}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
