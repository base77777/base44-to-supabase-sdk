import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../ui/Icon'

const POPULAR = ['مانتو لینن', 'شومیز کلاسیک', 'ست دو تکه', 'بافت', 'پیراهن مجلسی', 'دامن بلند']

export default function SearchPanel({ open, onClose }) {
  const [term, setTerm] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('is-locked')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 220)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [open, onClose])

  const goToResults = (value) => {
    const query = value.trim()
    onClose()
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop')
  }

  return (
    <div
      className={`search-panel ${open ? 'is-open' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی محصولات"
    >
      <div className="container search-panel__top">
        <span className="eyebrow">جستجو در کافه لباس</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن جستجو">
          <Icon name="close" size={22} />
        </button>
      </div>

      <form
        className="search-form"
        onSubmit={(event) => {
          event.preventDefault()
          goToResults(term)
        }}
      >
        <Icon name="search" size={22} />
        <input
          ref={inputRef}
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="نام محصول، دسته‌بندی یا کالکشن…"
          aria-label="عبارت جستجو"
        />
        <button type="submit" className="btn btn--sm">
          جستجو
        </button>
      </form>

      <div className="search-suggest">
        <span className="eyebrow">جستجوهای پرتکرار</span>
        <div className="search-suggest__tags">
          {POPULAR.map((item) => (
            <button key={item} type="button" className="tag-btn" onClick={() => goToResults(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
