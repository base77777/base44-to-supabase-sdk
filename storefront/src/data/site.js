export const site = {
  brandFa: 'کافه لباس',
  brandEn: 'CAFE LEBAS',
  slogan: 'استایل تو، امضای توست',
  description:
    'کافه لباس، بوتیک آنلاین پوشاک زنانه؛ انتخابی از پارچه‌های طبیعی، برش‌های آرام و طراحی‌هایی که سال‌ها همراه شما می‌مانند.',
  announcements: [
    'ارسال رایگان برای خرید بالای ۲٫۰۰۰٫۰۰۰ تومان',
    '۱۰٪ تخفیف اولین خرید با کد LEBAS10',
    'مرجوعی آسان تا ۷ روز پس از دریافت',
  ],
  contact: {
    phone: '۰۲۱ - ۸۸۷۷ ۶۶۵۵',
    phoneHref: 'tel:+982188776655',
    email: 'hello@cafelebas.com',
    address: 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۱۲۴',
    hours: 'شنبه تا پنجشنبه، ۱۰:۰۰ تا ۲۰:۰۰',
  },
  socials: [
    { name: 'اینستاگرام', label: 'Instagram', href: 'https://instagram.com' },
    { name: 'تلگرام', label: 'Telegram', href: 'https://telegram.org' },
    { name: 'واتساپ', label: 'WhatsApp', href: 'https://whatsapp.com' },
    { name: 'پینترست', label: 'Pinterest', href: 'https://pinterest.com' },
  ],
}

export const mainNav = [
  { label: 'صفحه اصلی', to: '/' },
  { label: 'فروشگاه', to: '/shop' },
  { label: 'جدیدترین‌ها', to: '/shop?new=1' },
  { label: 'لباس زنانه', to: '/#categories' },
  { label: 'تخفیف‌ها', to: '/shop?sale=1' },
  { label: 'درباره ما', to: '/about' },
  { label: 'تماس با ما', to: '/contact' },
]

export const footerGroups = [
  {
    title: 'خرید',
    links: [
      { label: 'همه محصولات', to: '/shop' },
      { label: 'جدیدترین‌ها', to: '/shop?new=1' },
      { label: 'تخفیف‌ها', to: '/shop?sale=1' },
      { label: 'علاقه‌مندی‌ها', to: '/favorites' },
      { label: 'راهنمای سایزبندی', to: '/size-guide' },
    ],
  },
  {
    title: 'خدمات مشتریان',
    links: [
      { label: 'پیگیری سفارش', to: '/track-order' },
      { label: 'روش‌های ارسال', to: '/shipping' },
      { label: 'قوانین و مقررات', to: '/terms' },
      { label: 'حساب کاربری', to: '/account' },
      { label: 'تماس با ما', to: '/contact' },
    ],
  },
  {
    title: 'کافه لباس',
    links: [
      { label: 'درباره ما', to: '/about' },
      { label: 'فروشگاه', to: '/shop' },
      { label: 'خروجی محصولات (CSV)', to: '/export' },
      { label: 'کتابخانه رسانه', to: '/media' },
      { label: 'سوالات متداول', to: '/terms' },
    ],
  },
]

export const trustBadges = [
  { title: 'نماد اعتماد الکترونیکی', caption: 'در انتظار تأیید' },
  { title: 'نماد ساماندهی', caption: 'در انتظار تأیید' },
]
