import { products } from './products'

const img = (id, w = 800, h = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

// Category terms — the same slugs are written to the WooCommerce CSV as
// "Categories", so a theme migration keeps every archive URL meaningful.
export const categories = [
  {
    slug: 'manto',
    name: 'مانتو',
    english: 'Manto',
    tagline: 'پوشش روزمره، با ظرافت',
    image: img('1485462537746-965f33f7f6a7'),
  },
  {
    slug: 'shomiz',
    name: 'شومیز',
    english: 'Shirt',
    tagline: 'پایه‌ی هر کمد لباس',
    image: img('1531123897727-8f129e1688ce'),
  },
  {
    slug: 'shalvar',
    name: 'شلوار',
    english: 'Trousers',
    tagline: 'فرم کشیده و راحت',
    image: img('1509631179647-0177331693ae'),
  },
  {
    slug: 'pirahan',
    name: 'پیراهن',
    english: 'Dress',
    tagline: 'برای لحظه‌های خاص',
    image: img('1550928431-ee0ec6db30d3'),
  },
  {
    slug: 'kot-vest',
    name: 'کت و جلیقه',
    english: 'Jacket & Vest',
    tagline: 'ساختار و وقار',
    image: img('1483985988355-763728e1935b'),
  },
  {
    slug: 'baft',
    name: 'بافت و پلیور',
    english: 'Knitwear',
    tagline: 'گرمای نرم پاییز',
    image: img('1485231183945-fffde7cc051e'),
  },
  {
    slug: 'set',
    name: 'ست زنانه',
    english: 'Set',
    tagline: 'هماهنگی کامل',
    image: img('1594633312681-425c7b97ccd1'),
  },
  {
    slug: 'accessory',
    name: 'اکسسوری',
    english: 'Accessories',
    tagline: 'جزئیات ماندگار',
    image: img('1492707892479-7bc8d5a4ee93'),
  },
]

export const categoryBySlug = (slug) => categories.find((category) => category.slug === slug)

export const countForCategory = (slug) =>
  products.filter((product) => product.category === slug).length
