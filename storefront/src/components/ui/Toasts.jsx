import { useStore } from '../../context/StoreContext'
import Icon from '../ui/Icon'

export default function Toasts() {
  const { toasts, dismissToast } = useStore()

  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          <Icon name="check" size={16} />
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="بستن پیام"
            style={{ marginInlineStart: 8, opacity: 0.7 }}
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
