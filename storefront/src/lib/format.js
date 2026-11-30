const faNumber = new Intl.NumberFormat('fa-IR')

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export const toFaDigits = (value) => String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)])

export const formatNumber = (value) => faNumber.format(value)

export const formatPrice = (value) => `${faNumber.format(value)} تومان`

export const formatPriceShort = (value) => {
  if (value >= 1000000) {
    const millions = value / 1000000
    return `${faNumber.format(Number(millions.toFixed(1)))} میلیون`
  }
  return faNumber.format(value)
}
