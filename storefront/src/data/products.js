// ─────────────────────────────────────────────────────────────────────────────
// CAFE LEBAS product catalogue
//
// Data is intentionally kept separate from presentation and shaped after
// WooCommerce's variable-product model:
//   id / sku / slug / name / type / status
//   regular_price / sale_price / price          (Toman, integer)
//   categories[]                                (category slugs)
//   attributes: color + size                    (pa_color / pa_size)
//   variations[]: color × size × stock          (WooCommerce variation rows)
//   images[]                                    (gallery order)
// This makes lib/woocommerce.js a straight mapping and keeps the visual layer
// swappable for a WordPress theme.
// ─────────────────────────────────────────────────────────────────────────────

import { SIZE_GROUPS } from './colors'

const img = (id, w = 900, h = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

const STOCK_CYCLE = [6, 9, 3, 12, 0, 5, 2, 8]

// Turns { color: ['S','M',...] } into explicit variation rows with stock,
// the exact shape a WooCommerce import expects for every purchasable combo.
const buildVariants = (spec, seed = 0) => {
  const rows = []
  let i = seed
  Object.entries(spec).forEach(([color, sizes]) => {
    sizes.forEach((size) => {
      rows.push({ color, size, stock: STOCK_CYCLE[i % STOCK_CYCLE.length] })
      i += 1
    })
  })
  return rows
}

const care = (extra = []) => [
  'شستشوی دستی با آب سرد و مایع لباسشویی ملایم',
  'خشک کردن در سایه و دور از نور مستقیم آفتاب',
  'اتوی ملایم از پشت پارچه',
  ...extra,
]

export const products = [
  {
    id: 1,
    sku: 'CL-MAN-1001',
    slug: 'linen-summer-manto',
    name: 'مانتو لینن تابستانی',
    englishName: 'Linen Summer Manto',
    category: 'manto',
    type: 'variable',
    status: 'publish',
    price: 2450000,
    regularPrice: 2980000,
    images: [img('1485462537746-965f33f7f6a7'), img('1554412933-514a83d2f3c8'), img('1490481651871-ab68de25d43d')],
    colors: ['cream', 'black', 'olive'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { cream: ['S', 'M', 'L', 'XL'], black: ['M', 'L'], olive: ['S', 'M', 'XL'] },
      0,
    ),
    rating: 4.8,
    reviewCount: 46,
    sold: 312,
    createdAt: '2026-11-18',
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    shortDescription: 'مانتوی لینن با برش راسته و آستین بلند؛ سبک، خنک و ساخته‌شده برای روزهای گرم.',
    description: [
      'این مانتو از لینن اروپایی با بافت طبیعی تولید شده است؛ الیافی که هوا را عبور می‌دهند و در گرمای تابستان حس خنکی را حفظ می‌کنند.',
      'برش راسته و قد بلند، فرمی کشیده و آرام به استایل می‌دهد. درزهای پنهان و دکمه‌های صدفی جزئیاتی هستند که تنها در نگاه نزدیک دیده می‌شوند.',
      'این مدل با شلوار پارچه‌ای راسته یا دامن بلند ترکیب می‌شود و از صبح تا عصر همراه شماست.',
    ],
    fabric: '۱۰۰٪ لینن اروپایی، وزن ۱۸۰ گرم بر متر مربع، بدون آستر',
    care: care(),
    specs: [
      { label: 'جنس', value: 'لینن' },
      { label: 'فرم', value: 'راسته' },
      { label: 'قد', value: '۱۲۰ سانتی‌متر' },
      { label: 'آستین', value: 'بلند' },
      { label: 'فصل', value: 'بهار و تابستان' },
    ],
  },
  {
    id: 2,
    sku: 'CL-SHO-1002',
    slug: 'classic-shirt',
    name: 'شومیز کلاسیک',
    englishName: 'Classic Shirt',
    category: 'shomiz',
    type: 'variable',
    status: 'publish',
    price: 1290000,
    regularPrice: 1290000,
    images: [img('1531123897727-8f129e1688ce'), img('1596755094514-f87e34085b2c'), img('1490481651871-ab68de25d43d')],
    colors: ['ivory', 'black', 'denim'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { ivory: ['S', 'M', 'L', 'XL'], black: ['S', 'M', 'L'], denim: ['M', 'L', 'XL'] },
      1,
    ),
    rating: 4.7,
    reviewCount: 38,
    sold: 274,
    createdAt: '2026-11-02',
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    shortDescription: 'شومیز پنبه‌ای با یقه کلاسیک و دکمه‌های مات؛ پایه‌ی هر کمد لباس.',
    description: [
      'شومیز کلاسیک با پارچه‌ی پنبه‌ای فشرده و برش کمی گشاد طراحی شده تا هم زیر کت و هم به‌تنهایی فرم داشته باشد.',
      'یقه‌ی استاندارد، مچ دکمه‌دار و درز‌های تمیز، این شومیز را به یک انتخاب همیشگی تبدیل می‌کند.',
    ],
    fabric: '۹۷٪ پنبه، ۳٪ الاستان، بافت فشرده',
    care: care(['اتوی گرم روی یقه و مچ']),
    specs: [
      { label: 'جنس', value: 'پنبه' },
      { label: 'فرم', value: 'کمی گشاد' },
      { label: 'یقه', value: 'کلاسیک' },
      { label: 'آستین', value: 'بلند' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 3,
    sku: 'CL-SHA-1003',
    slug: 'straight-trousers',
    name: 'شلوار پارچه‌ای راسته',
    englishName: 'Straight Tailored Trousers',
    category: 'shalvar',
    type: 'variable',
    status: 'publish',
    price: 1590000,
    regularPrice: 1890000,
    images: [img('1509631179647-0177331693ae'), img('1467043237213-65f2da53396f'), img('1479064555552-3ef4979f8908')],
    colors: ['black', 'grey', 'camel'],
    sizes: SIZE_GROUPS.bottoms,
    variants: buildVariants(
      { black: ['36', '38', '40', '42'], grey: ['36', '38', '40'], camel: ['38', '40', '42'] },
      2,
    ),
    rating: 4.6,
    reviewCount: 29,
    sold: 198,
    createdAt: '2026-10-21',
    isNew: false,
    isBestSeller: false,
    isFeatured: true,
    shortDescription: 'شلوار پارچه‌ای با فرم راسته و کمر بلند؛ کشیده و رسمی، بدون سختی.',
    description: [
      'پارچه‌ی کرپ با درجه‌ی کشسانی کم، خط‌های شلوار را ثابت نگه می‌دارد و در طول روز چروک نمی‌شود.',
      'کمر بلند و جیب‌های مورب، فرمی کشیده ایجاد می‌کنند که با شومیز یا بافت به یک اندازه هماهنگ است.',
    ],
    fabric: '۶۸٪ پلی‌استر، ۲۸٪ ویسکوز، ۴٪ الاستان',
    care: care(['شستشو با برنامه‌ی ملایم ماشین لباسشویی']),
    specs: [
      { label: 'جنس', value: 'کرپ کشسان' },
      { label: 'فرم', value: 'راسته' },
      { label: 'کمر', value: 'بلند' },
      { label: 'قد پاچه', value: '۱۰۲ سانتی‌متر' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 4,
    sku: 'CL-PIR-1004',
    slug: 'evening-dress',
    name: 'پیراهن مجلسی',
    englishName: 'Evening Dress',
    category: 'pirahan',
    type: 'variable',
    status: 'publish',
    price: 3450000,
    regularPrice: 3450000,
    images: [img('1550928431-ee0ec6db30d3'), img('1539008835657-9e8e9680c956'), img('1496747611176-843222e1e57c')],
    colors: ['black', 'wine', 'dusty-pink'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { black: ['S', 'M', 'L'], wine: ['S', 'M', 'L', 'XL'], 'dusty-pink': ['M', 'L'] },
      3,
    ),
    rating: 4.9,
    reviewCount: 52,
    sold: 164,
    createdAt: '2026-11-25',
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    shortDescription: 'پیراهن ساتن با برش اریب و قد میدی؛ برای شب‌هایی که باید به‌یاد بماند.',
    description: [
      'این پیراهن از ساتن سنگین با درخشش مات دوخته شده و برش اریب آن، فرم بدن را نرم دنبال می‌کند.',
      'بندهای قابل تنظیم و درز پشت، آزادی حرکت را حفظ می‌کنند. با کفش پاشنه‌بلند یا صندل تخت، هر دو درست است.',
    ],
    fabric: 'ساتن ویسکوز با درخشش مات، آستر کامل',
    care: care(['شستشوی خشک توصیه می‌شود', 'آویز کردن روی چوب‌لباسی پهن']),
    specs: [
      { label: 'جنس', value: 'ساتن ویسکوز' },
      { label: 'فرم', value: 'برش اریب' },
      { label: 'قد', value: 'میدی' },
      { label: 'مناسب برای', value: 'مهمانی و مراسم' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 5,
    sku: 'CL-KOT-1005',
    slug: 'minimal-blazer',
    name: 'کت زنانه مینیمال',
    englishName: 'Minimal Blazer',
    category: 'kot-vest',
    type: 'variable',
    status: 'publish',
    price: 4200000,
    regularPrice: 4900000,
    images: [img('1483985988355-763728e1935b'), img('1539109136881-3be0616acf4b'), img('1551232864-3f0890e580d9')],
    colors: ['cream', 'black', 'brown'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { cream: ['S', 'M', 'L'], black: ['S', 'M', 'L', 'XL'], brown: ['M', 'L'] },
      4,
    ),
    rating: 4.8,
    reviewCount: 34,
    sold: 142,
    createdAt: '2026-10-08',
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    shortDescription: 'کت ساختارمند با یقه‌ی باریک و آستر ساتن؛ رسمی، اما نه خشک.',
    description: [
      'کت مینیمال با ساختار نیمه‌آستر و یقه‌ی باریک طراحی شده تا خط شانه را تمیز نگه دارد.',
      'یک دکمه‌ی مات در مرکز و جیب‌های پنهان، سکوت بصری این کت را کامل می‌کنند.',
    ],
    fabric: '۷۰٪ پشم، ۳۰٪ پلی‌استر، آستر ساتن',
    care: care(['شستشوی خشک']),
    specs: [
      { label: 'جنس', value: 'پشم ترکیبی' },
      { label: 'فرم', value: 'ساختارمند' },
      { label: 'یقه', value: 'باریک' },
      { label: 'قد', value: '۷۰ سانتی‌متر' },
      { label: 'فصل', value: 'پاییز و زمستان' },
    ],
  },
  {
    id: 6,
    sku: 'CL-BAF-1006',
    slug: 'knit-pullover',
    name: 'پلیور بافت',
    englishName: 'Knit Pullover',
    category: 'baft',
    type: 'variable',
    status: 'publish',
    price: 1850000,
    regularPrice: 1850000,
    images: [img('1485231183945-fffde7cc051e'), img('1518577915332-c2a19f149a75'), img('1558769132-cb1aea458c5e')],
    colors: ['cream', 'grey', 'olive'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { cream: ['S', 'M', 'L'], grey: ['M', 'L', 'XL'], olive: ['S', 'M'] },
      5,
    ),
    rating: 4.7,
    reviewCount: 41,
    sold: 231,
    createdAt: '2026-11-12',
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    shortDescription: 'پلیور بافت درشت با یقه‌ی گرد و آستین رگلان؛ گرم و نرم، بدون سنگینی.',
    description: [
      'بافت درشت با نخ پشمی نرم، گرمای لازم را بدون حجم اضافه فراهم می‌کند.',
      'آستین رگلان و یقه‌ی گرد، خط شانه را نرم می‌کنند؛ این پلیور با شلوار راسته یا دامن بلند کامل می‌شود.',
    ],
    fabric: '۶۰٪ پشم مرینو، ۴۰٪ اکریلیک',
    care: care(['شستشوی دستی، خشک کردن خوابیده']),
    specs: [
      { label: 'جنس', value: 'پشم مرینو' },
      { label: 'فرم', value: 'راحت' },
      { label: 'یقه', value: 'گرد' },
      { label: 'آستین', value: 'رگلان' },
      { label: 'فصل', value: 'پاییز و زمستان' },
    ],
  },
  {
    id: 7,
    sku: 'CL-SET-1007',
    slug: 'two-piece-set',
    name: 'ست دو تکه زنانه',
    englishName: 'Two Piece Set',
    category: 'set',
    type: 'variable',
    status: 'publish',
    price: 2890000,
    regularPrice: 3290000,
    images: [img('1594633312681-425c7b97ccd1'), img('1503342394128-c104d54dba01'), img('1525507119028-ed4c629a60a3')],
    colors: ['cream', 'dusty-pink', 'denim'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { cream: ['S', 'M', 'L'], 'dusty-pink': ['S', 'M', 'L', 'XL'], denim: ['M', 'L'] },
      6,
    ),
    rating: 4.9,
    reviewCount: 27,
    sold: 119,
    createdAt: '2026-11-27',
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    shortDescription: 'ست دو تکه‌ی هم‌رنگ شامل تاپ و شلوار؛ ترکیبی که همیشه درست است.',
    description: [
      'این ست از پارچه‌ی ویسکوز نرم دوخته شده و دو تکه‌ی آن جداگانه هم قابل استفاده‌اند.',
      'برش آزاد تاپ و کمر کشی شلوار، فرمی راحت برای روزهای طولانی ایجاد می‌کند.',
    ],
    fabric: '۱۰۰٪ ویسکوز، بافت نرم',
    care: care(),
    specs: [
      { label: 'جنس', value: 'ویسکوز' },
      { label: 'اجزا', value: 'تاپ + شلوار' },
      { label: 'فرم', value: 'آزاد' },
      { label: 'کمر', value: 'کشی' },
      { label: 'فصل', value: 'بهار و تابستان' },
    ],
  },
  {
    id: 8,
    sku: 'CL-MAN-1008',
    slug: 'tailored-manto',
    name: 'مانتو کتی',
    englishName: 'Tailored Coat-Manto',
    category: 'manto',
    type: 'variable',
    status: 'publish',
    price: 3150000,
    regularPrice: 3690000,
    images: [img('1539109136881-3be0616acf4b'), img('1554412933-514a83d2f3c8'), img('1495121605193-b116b5b9c5fe')],
    colors: ['black', 'brown', 'camel'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants(
      { black: ['S', 'M', 'L', 'XL'], brown: ['M', 'L'], camel: ['S', 'M', 'L'] },
      7,
    ),
    rating: 4.8,
    reviewCount: 61,
    sold: 287,
    createdAt: '2026-09-30',
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    shortDescription: 'مانتوی کتی با یقه‌ی برگردان و دو ردیف دکمه؛ فرم رسمی روزمره.',
    description: [
      'این مانتو با ساختار کتی و پارچه‌ی ضخیم، خط بدن را صاف نگه می‌دارد و در هوای خنک گرم است.',
      'دو ردیف دکمه و کمربند پارچه‌ای، امکان تغییر فرم را می‌دهند.',
    ],
    fabric: '۶۵٪ پشم، ۳۵٪ ویسکوز، آستر کامل',
    care: care(['شستشوی خشک']),
    specs: [
      { label: 'جنس', value: 'پشم ترکیبی' },
      { label: 'فرم', value: 'کتی' },
      { label: 'قد', value: '۱۱۵ سانتی‌متر' },
      { label: 'بسته‌شدن', value: 'دو ردیف دکمه' },
      { label: 'فصل', value: 'پاییز و زمستان' },
    ],
  },
  {
    id: 9,
    sku: 'CL-SHO-1009',
    slug: 'striped-shirt',
    name: 'شومیز راه‌راه',
    englishName: 'Striped Shirt',
    category: 'shomiz',
    type: 'variable',
    status: 'publish',
    price: 1390000,
    regularPrice: 1390000,
    images: [img('1544005313-94ddf0286df2'), img('1531123897727-8f129e1688ce'), img('1490481651871-ab68de25d43d')],
    colors: ['ivory', 'denim'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants({ ivory: ['S', 'M', 'L'], denim: ['S', 'M', 'L', 'XL'] }, 8),
    rating: 4.5,
    reviewCount: 22,
    sold: 143,
    createdAt: '2026-11-24',
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
    shortDescription: 'شومیز راه‌راه با برش اورسایز و آستین بلند؛ ساده و در عین حال چشم‌نواز.',
    description: [
      'راه‌راه‌های باریک و فاصله‌ی حساب‌شده، این شومیز را از یک پیراهن ساده جدا می‌کند.',
      'برش اورسایز آن را می‌توان داخل شلوار گذاشت یا باز رها کرد.',
    ],
    fabric: '۱۰۰٪ پنبه‌ی نخی، بافت سبک',
    care: care(),
    specs: [
      { label: 'جنس', value: 'پنبه' },
      { label: 'فرم', value: 'اورسایز' },
      { label: 'یقه', value: 'کلاسیک' },
      { label: 'آستین', value: 'بلند' },
      { label: 'فصل', value: 'بهار و تابستان' },
    ],
  },
  {
    id: 10,
    sku: 'CL-DAM-1010',
    slug: 'long-skirt',
    name: 'دامن بلند',
    englishName: 'Long Skirt',
    category: 'shalvar',
    type: 'variable',
    status: 'publish',
    price: 1690000,
    regularPrice: 1690000,
    images: [img('1496747611176-843222e1e57c'), img('1515372039744-b8f02a3ae446'), img('1525507119028-ed4c629a60a3')],
    colors: ['cream', 'brown', 'black'],
    sizes: SIZE_GROUPS.bottoms,
    variants: buildVariants({ cream: ['36', '38', '40'], brown: ['38', '40', '42'], black: ['36', '38', '40', '42'] }, 9),
    rating: 4.7,
    reviewCount: 31,
    sold: 176,
    createdAt: '2026-11-06',
    isNew: false,
    isBestSeller: false,
    isFeatured: true,
    shortDescription: 'دامن بلند پارچه‌ای با فرم اِی‌لاین و کمر کشی؛ سبک و روان.',
    description: [
      'فرم اِی‌لاین این دامن، حرکت را آزاد می‌گذارد و در عین حال خط بدن را می‌پوشاند.',
      'کمر کشی پنهان و جیب‌های دوخته‌شده، راحتی روزمره را تکمیل می‌کنند.',
    ],
    fabric: '۱۰۰٪ ویسکوز، آستر سبک',
    care: care(),
    specs: [
      { label: 'جنس', value: 'ویسکوز' },
      { label: 'فرم', value: 'اِی‌لاین' },
      { label: 'قد', value: '۹۵ سانتی‌متر' },
      { label: 'کمر', value: 'کشی' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 11,
    sku: 'CL-VES-1011',
    slug: 'women-vest',
    name: 'وست زنانه',
    englishName: 'Women Vest',
    category: 'kot-vest',
    type: 'variable',
    status: 'publish',
    price: 1990000,
    regularPrice: 2390000,
    images: [img('1591047139829-d91aecb6caea'), img('1475180098004-ca77a66827be'), img('1558769132-cb1aea458c5e')],
    colors: ['black', 'grey', 'camel'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants({ black: ['S', 'M', 'L'], grey: ['S', 'M', 'L', 'XL'], camel: ['M', 'L'] }, 10),
    rating: 4.6,
    reviewCount: 25,
    sold: 167,
    createdAt: '2026-10-26',
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    shortDescription: 'وست ساختارمند با یقه‌ی هفت و دکمه‌های مات؛ لایه‌ی سوم استایل.',
    description: [
      'وست با فرم کوتاه و خط کمر مشخص، روی شومیز یا بافت لایه‌ای تمیز می‌سازد.',
      'پارچه‌ی ضخیم آن، فرم شانه را ثابت نگه می‌دارد.',
    ],
    fabric: '۷۲٪ پلی‌استر، ۲۵٪ ویسکوز، ۳٪ الاستان',
    care: care(['شستشوی خشک']),
    specs: [
      { label: 'جنس', value: 'پارچه‌ی ساختارمند' },
      { label: 'فرم', value: 'کوتاه' },
      { label: 'یقه', value: 'هفت' },
      { label: 'قد', value: '۵۵ سانتی‌متر' },
      { label: 'فصل', value: 'پاییز و زمستان' },
    ],
  },
  {
    id: 12,
    sku: 'CL-BLO-1012',
    slug: 'long-sleeve-blouse',
    name: 'بلوز آستین بلند',
    englishName: 'Long Sleeve Blouse',
    category: 'shomiz',
    type: 'variable',
    status: 'publish',
    price: 1150000,
    regularPrice: 1150000,
    images: [img('1554568218-0f1715e72254'), img('1583744946564-b52ac1c389c8'), img('1562157873-818bc0726f68')],
    colors: ['ivory', 'dusty-pink', 'black'],
    sizes: SIZE_GROUPS.apparel,
    variants: buildVariants({ ivory: ['S', 'M', 'L', 'XL'], 'dusty-pink': ['S', 'M'], black: ['M', 'L'] }, 11),
    rating: 4.5,
    reviewCount: 19,
    sold: 208,
    createdAt: '2026-11-20',
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
    shortDescription: 'بلوز ساتن با آستین بلند و مچ کشی؛ نرم، سبک و چندکاره.',
    description: [
      'بلوز ساتن با درخشش ملایم، زیر کت رسمی و کنار شلوار جین هر دو درست است.',
      'مچ کشی و برش آزاد، آن را به یک تکه‌ی راحت برای روزهای کاری تبدیل می‌کند.',
    ],
    fabric: '۱۰۰٪ ساتن پلی‌استر با درخشش مات',
    care: care(['اتوی خنک از پشت پارچه']),
    specs: [
      { label: 'جنس', value: 'ساتن' },
      { label: 'فرم', value: 'آزاد' },
      { label: 'آستین', value: 'بلند' },
      { label: 'یقه', value: 'گرد' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 13,
    sku: 'CL-ACC-1013',
    slug: 'silk-scarf',
    name: 'شال ابریشمی',
    englishName: 'Silk Scarf',
    category: 'accessory',
    type: 'variable',
    status: 'publish',
    price: 890000,
    regularPrice: 890000,
    images: [img('1525507119028-ed4c629a60a3'), img('1492707892479-7bc8d5a4ee93'), img('1479064555552-3ef4979f8908')],
    colors: ['cream', 'dusty-pink', 'wine', 'olive'],
    sizes: SIZE_GROUPS.oneSize,
    variants: buildVariants(
      { cream: ['Free Size'], 'dusty-pink': ['Free Size'], wine: ['Free Size'], olive: ['Free Size'] },
      12,
    ),
    rating: 4.9,
    reviewCount: 44,
    sold: 356,
    createdAt: '2026-11-15',
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    shortDescription: 'شال ابریشمی ۹۰×۹۰ با لبه‌ی دست‌دوز؛ جزئیاتی که استایل را کامل می‌کند.',
    description: [
      'ابریشم خالص با چاپ ملایم و لبه‌ی دست‌دوز، این شال را به یک همراه همیشگی تبدیل می‌کند.',
      'می‌توانید آن را روی شانه، دور گردن یا به‌عنوان بند کیف ببندید.',
    ],
    fabric: '۱۰۰٪ ابریشم طبیعی، ۹۰×۹۰ سانتی‌متر',
    care: care(['شستشوی خشک']),
    specs: [
      { label: 'جنس', value: 'ابریشم' },
      { label: 'ابعاد', value: '۹۰×۹۰ سانتی‌متر' },
      { label: 'لبه', value: 'دست‌دوز' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
  {
    id: 14,
    sku: 'CL-ACC-1014',
    slug: 'minimal-handbag',
    name: 'کیف دستی مینیمال',
    englishName: 'Minimal Handbag',
    category: 'accessory',
    type: 'variable',
    status: 'publish',
    price: 2650000,
    regularPrice: 2950000,
    images: [img('1492707892479-7bc8d5a4ee93'), img('1519415943484-9fa1873496d4'), img('1479064555552-3ef4979f8908')],
    colors: ['brown', 'black', 'cream'],
    sizes: SIZE_GROUPS.oneSize,
    variants: buildVariants({ brown: ['Free Size'], black: ['Free Size'], cream: ['Free Size'] }, 13),
    rating: 4.8,
    reviewCount: 18,
    sold: 96,
    createdAt: '2026-10-14',
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    shortDescription: 'کیف چرم طبیعی با بند قابل تنظیم و بدنه‌ی ساختارمند؛ ساده و ماندگار.',
    description: [
      'چرم طبیعی با پرداخت مات و دوخت دستی، این کیف را در گذر زمان زیباتر می‌کند.',
      'فضای داخلی حساب‌شده برای موبایل، کیف پول و لوازم ضروری کافی است.',
    ],
    fabric: 'چرم طبیعی گاوی، آستر پارچه‌ای',
    care: ['تمیز کردن با پارچه‌ی نرم و خشک', 'دور از رطوبت و حرارت مستقیم', 'نگهداری در کیسه‌ی پارچه‌ای'],
    specs: [
      { label: 'جنس', value: 'چرم طبیعی' },
      { label: 'ابعاد', value: '۲۴×۱۸×۸ سانتی‌متر' },
      { label: 'بند', value: 'قابل تنظیم' },
      { label: 'فصل', value: 'چهارفصل' },
    ],
  },
]

// ── Derived helpers ──────────────────────────────────────────────────────────

export const discountPercent = (product) =>
  product.regularPrice > product.price
    ? Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)
    : 0

export const productBySlug = (slug) => products.find((product) => product.slug === slug)

export const findVariant = (product, color, size) =>
  product?.variants.find((variant) => variant.color === color && variant.size === size)

export const isVariantInStock = (product, color, size) =>
  Boolean(findVariant(product, color, size)?.stock > 0)

export const productInStock = (product) => product.variants.some((variant) => variant.stock > 0)

export const relatedProducts = (product, limit = 4) => {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category)
  const others = products.filter((item) => item.id !== product.id && item.category !== product.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export const allColors = (items = products) => {
  const used = new Set()
  items.forEach((product) => product.colors.forEach((color) => used.add(color)))
  return [...used]
}

export const allSizes = (items = products) => {
  const order = [...SIZE_GROUPS.apparel, ...SIZE_GROUPS.bottoms, ...SIZE_GROUPS.oneSize]
  const used = new Set()
  items.forEach((product) => product.sizes.forEach((size) => used.add(size)))
  return order.filter((size) => used.has(size))
}

export const priceBounds = (items = products) => ({
  min: Math.min(...items.map((product) => product.price)),
  max: Math.max(...items.map((product) => product.price)),
})
