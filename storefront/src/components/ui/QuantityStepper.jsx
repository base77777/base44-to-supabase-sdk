import Icon from './Icon'

export default function QuantityStepper({ value, onChange, min = 1, max = 10, label = 'تعداد' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="افزایش تعداد"
      >
        <Icon name="plus" size={16} />
      </button>
      <output aria-live="polite">{new Intl.NumberFormat('fa-IR').format(value)}</output>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="کاهش تعداد"
      >
        <Icon name="minus" size={16} />
      </button>
    </div>
  )
}
