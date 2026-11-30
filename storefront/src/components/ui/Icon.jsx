const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  bag: (
    <>
      <path d="M5.5 8h13l1 12.5h-15L5.5 8Z" />
      <path d="M9 8V6.2a3 3 0 0 1 6 0V8" />
    </>
  ),
  heart: (
    <path d="M12 20.2S4.4 15.6 4.4 10.4A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.6 2.2c0 5.2-7.6 9.8-7.6 9.8Z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8.4" r="3.6" />
      <path d="M4.8 20c1.3-3.4 3.9-5.1 7.2-5.1s5.9 1.7 7.2 5.1" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </>
  ),
  close: (
    <>
      <path d="m6.5 6.5 11 11" />
      <path d="m17.5 6.5-11 11" />
    </>
  ),
  chevronDown: <path d="m6 9.5 6 5.5 6-5.5" />,
  chevronLeft: <path d="m14 6-6 6 6 6" />,
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  check: <path d="m5 13 4.5 4.5L19 7" />,
  filter: (
    <>
      <path d="M4 7h16" />
      <path d="M7 12h10" />
      <path d="M10 17h4" />
    </>
  ),
  trash: (
    <>
      <path d="M5 7h14" />
      <path d="M9 7V5h6v2" />
      <path d="M7 7l1 13h8l1-13" />
    </>
  ),
  truck: (
    <>
      <path d="M3 7h10v9H3z" />
      <path d="M13 10h4l4 3v3h-8z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 4l7 3v5c0 4-3 6.6-7 8-4-1.4-7-4-7-8V7l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  refresh: (
    <>
      <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8" />
      <path d="M20 4v4h-4" />
      <path d="M20 12a8 8 0 0 1-13.6 5.7L4 16" />
      <path d="M4 20v-4h4" />
    </>
  ),
  star: <path d="m12 4.5 2.3 4.9 5.2.7-3.8 3.7 1 5.2-4.7-2.5-4.7 2.5 1-5.2L4.5 10l5.2-.7L12 4.5Z" />,
  mail: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <path d="M7 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2Z" />
  ),
  pin: (
    <>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.3l2.7 1.7" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 4v5" />
      <path d="M12 15v5" />
      <path d="M4 12h5" />
      <path d="M15 12h5" />
      <path d="m7 7 2.5 2.5" />
      <path d="m14.5 14.5 2.5 2.5" />
      <path d="m17 7-2.5 2.5" />
      <path d="m9.5 14.5-2.5 2.5" />
    </>
  ),
  package: (
    <>
      <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" />
      <path d="m4 7.2 8 4.3 8-4.3" />
      <path d="M12 11.5V21" />
    </>
  ),
  ruler: (
    <>
      <path d="M3 9h18v6H3z" />
      <path d="M7 9v3" />
      <path d="M11 9v3" />
      <path d="M15 9v3" />
      <path d="M19 9v3" />
    </>
  ),
}

export default function Icon({ name, size = 20, filled = false, strokeWidth = 1.5, ...rest }) {
  const path = icons[name]
  if (!path) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {path}
    </svg>
  )
}
