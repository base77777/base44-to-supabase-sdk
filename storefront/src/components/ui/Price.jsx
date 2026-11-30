import { formatPrice } from '../../lib/format'

export default function Price({ product, className = '' }) {
  const hasDiscount = product.price < product.regularPrice
  return (
    <div className={`price ${className}`.trim()}>
      <span className="price__current">{formatPrice(product.price)}</span>
      {hasDiscount && (
        <span className="price__old">
          <span className="sr-only">قیمت پیش از تخفیف: </span>
          {formatPrice(product.regularPrice)}
        </span>
      )}
    </div>
  )
}
