import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const CART_KEY = 'cafe-lebas:cart:v1'
const FAVORITES_KEY = 'cafe-lebas:favorites:v1'

const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const writeStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable (private mode) — cart simply stays in memory */
  }
}

const StoreContext = createContext(null)

export const cartItemKey = (productId, color, size) => `${productId}::${color}::${size}`

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []))
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, []))
  const [toasts, setToasts] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const toastTimers = useRef(new Map())

  useEffect(() => writeStorage(CART_KEY, cart), [cart])
  useEffect(() => writeStorage(FAVORITES_KEY, favorites), [favorites])

  useEffect(() => {
    const timers = toastTimers.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [])

  const notify = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((current) => [...current.slice(-2), { id, message }])
    const timer = window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
      toastTimers.current.delete(id)
    }, 3200)
    toastTimers.current.set(id, timer)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
    const timer = toastTimers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      toastTimers.current.delete(id)
    }
  }, [])

  const addItem = useCallback(
    (product, { color, size, qty = 1 }) => {
      const key = cartItemKey(product.id, color, size)
      setCart((current) => {
        const existing = current.find((item) => item.key === key)
        if (existing) {
          return current.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item,
          )
        }
        return [
          ...current,
          {
            key,
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            regularPrice: product.regularPrice,
            image: product.images[0],
            color,
            size,
            qty,
          },
        ]
      })
      notify('به سبد خرید اضافه شد')
    },
    [notify],
  )

  const updateQty = useCallback((key, qty) => {
    setCart((current) =>
      current
        .map((item) => (item.key === key ? { ...item, qty: Math.max(1, Math.min(10, qty)) } : item))
        .filter((item) => item.qty > 0),
    )
  }, [])

  const removeItem = useCallback((key) => {
    setCart((current) => current.filter((item) => item.key !== key))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleFavorite = useCallback(
    (productId) => {
      setFavorites((current) => {
        const exists = current.includes(productId)
        notify(exists ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد')
        return exists ? current.filter((id) => id !== productId) : [...current, productId]
      })
    },
    [notify],
  )

  const isFavorite = useCallback((productId) => favorites.includes(productId), [favorites])

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart])

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      favorites,
      toggleFavorite,
      isFavorite,
      toasts,
      notify,
      dismissToast,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
    }),
    [
      cart,
      cartCount,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      favorites,
      toggleFavorite,
      isFavorite,
      toasts,
      notify,
      dismissToast,
      cartOpen,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside <StoreProvider>')
  return context
}
