// Product attribute vocabulary.
// Mirrors WooCommerce "global attributes": every color/size is a term that can be
// mapped 1:1 to pa_color / pa_size when this catalogue is imported into WooCommerce.

export const COLORS = [
  { slug: 'cream', name: 'کرم', hex: '#E9DCC9' },
  { slug: 'ivory', name: 'شیری', hex: '#F4EDE3' },
  { slug: 'black', name: 'مشکی', hex: '#252323' },
  { slug: 'dusty-pink', name: 'صورتی چرک', hex: '#D8A9A8' },
  { slug: 'brown', name: 'قهوه‌ای', hex: '#8B6F5E' },
  { slug: 'olive', name: 'زیتونی', hex: '#7C8464' },
  { slug: 'denim', name: 'آبی دودی', hex: '#6E7B87' },
  { slug: 'wine', name: 'شرابی', hex: '#7A2E3B' },
  { slug: 'grey', name: 'طوسی', hex: '#A9A29B' },
  { slug: 'camel', name: 'شتری', hex: '#C2A183' },
]

export const SIZE_GROUPS = {
  apparel: ['S', 'M', 'L', 'XL'],
  bottoms: ['36', '38', '40', '42'],
  oneSize: ['Free Size'],
}

export const colorBySlug = (slug) => COLORS.find((color) => color.slug === slug)

// Size guide rows (centimetres) — also the source for the size-guide table.
export const SIZE_GUIDE = [
  { size: 'S', bust: '84–88', waist: '66–70', hip: '92–96', length: '60' },
  { size: 'M', bust: '88–92', waist: '70–74', hip: '96–100', length: '62' },
  { size: 'L', bust: '92–98', waist: '74–80', hip: '100–106', length: '64' },
  { size: 'XL', bust: '98–104', waist: '80–86', hip: '106–112', length: '66' },
]

export const BOTTOM_SIZE_GUIDE = [
  { size: '36', waist: '64–68', hip: '90–94', length: '100' },
  { size: '38', waist: '68–72', hip: '94–98', length: '101' },
  { size: '40', waist: '72–77', hip: '98–103', length: '102' },
  { size: '42', waist: '77–82', hip: '103–108', length: '103' },
]
