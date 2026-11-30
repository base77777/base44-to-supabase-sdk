import { products } from '../data/products'
import { categoryBySlug } from '../data/categories'
import { colorBySlug } from '../data/colors'

// WooCommerce product-import column set (variable products + variation rows).
const HEADER = [
  'ID',
  'Type',
  'SKU',
  'Name',
  'Published',
  'Is featured?',
  'Visibility in catalog',
  'Short description',
  'Description',
  'Regular price',
  'Sale price',
  'Categories',
  'Tags',
  'Images',
  'In stock?',
  'Stock',
  'Weight (kg)',
  'Attribute 1 name',
  'Attribute 1 value(s)',
  'Attribute 1 visible',
  'Attribute 1 global',
  'Attribute 2 name',
  'Attribute 2 value(s)',
  'Attribute 2 visible',
  'Attribute 2 global',
  'Parent',
]

const COLUMNS = HEADER.length

const cell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`

const line = (cells) => {
  const padded = [...cells]
  while (padded.length < COLUMNS) padded.push('')
  return padded.slice(0, COLUMNS).map(cell).join(',')
}

const salePrice = (product) => (product.price < product.regularPrice ? product.price : '')

const tagsOf = (product) => {
  const tags = []
  if (product.isNew) tags.push('جدید')
  if (product.isBestSeller) tags.push('پرفروش')
  if (salePrice(product) !== '') tags.push('تخفیف')
  return tags.join(', ')
}

export const buildWooCommerceRows = () => {
  const rows = [line(HEADER)]

  products.forEach((product) => {
    const category = categoryBySlug(product.category)
    const totalStock = product.variants.reduce((sum, variant) => sum + variant.stock, 0)

    rows.push(
      line([
        product.id,
        'variable',
        product.sku,
        product.name,
        '1',
        product.isFeatured ? '1' : '0',
        'visible',
        product.shortDescription,
        product.description.join('\n\n'),
        product.regularPrice,
        salePrice(product),
        category ? category.name : '',
        tagsOf(product),
        product.images.join(', '),
        totalStock > 0 ? '1' : '0',
        totalStock,
        '',
        'رنگ',
        product.colors.map((slug) => colorBySlug(slug)?.name).join(', '),
        '1',
        '1',
        'سایز',
        product.sizes.join(', '),
        '1',
        '1',
        '',
      ]),
    )

    product.variants.forEach((variant, index) => {
      rows.push(
        line([
          product.id * 100 + index + 1,
          'variation',
          `${product.sku}-${variant.color}-${variant.size}`,
          '',
          '1',
          '0',
          '',
          '',
          '',
          product.regularPrice,
          salePrice(product),
          '',
          '',
          '',
          variant.stock > 0 ? '1' : '0',
          variant.stock,
          '',
          'رنگ',
          colorBySlug(variant.color)?.name ?? variant.color,
          '',
          '',
          'سایز',
          variant.size,
          '',
          '',
          product.id,
        ]),
      )
    })
  })

  return rows
}

export const buildWooCommerceCsv = () => `\uFEFF${buildWooCommerceRows().join('\r\n')}`

export const downloadCsv = (filename = 'cafe-lebas-woocommerce-products.csv') => {
  const csv = buildWooCommerceCsv()
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
  return csv
}
