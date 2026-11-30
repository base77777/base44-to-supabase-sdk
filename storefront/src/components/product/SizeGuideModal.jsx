import Modal from '../ui/Modal'
import { BOTTOM_SIZE_GUIDE, SIZE_GUIDE } from '../../data/colors'
import { toFaDigits } from '../../lib/format'

export default function SizeGuideModal({ open, onClose, numeric = false }) {
  const rows = numeric ? BOTTOM_SIZE_GUIDE : SIZE_GUIDE

  return (
    <Modal open={open} onClose={onClose} title="راهنمای سایزبندی">
      <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', lineHeight: 2 }}>
        اندازه‌ها بر حسب سانتی‌متر و بر اساس اندام اندازه‌گیری شده است. اگر بین دو سایز هستید،
        سایز بزرگ‌تر را انتخاب کنید.
      </p>
      <table className="size-table size-guide-table">
        <thead>
          <tr>
            <th>سایز</th>
            {numeric ? (
              <>
                <th>دور کمر</th>
                <th>دور باسن</th>
                <th>قد</th>
              </>
            ) : (
              <>
                <th>دور سینه</th>
                <th>دور کمر</th>
                <th>دور باسن</th>
                <th>قد آستین</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size}>
              <td>{toFaDigits(row.size)}</td>
              {numeric ? (
                <>
                  <td>{row.waist}</td>
                  <td>{row.hip}</td>
                  <td>{row.length}</td>
                </>
              ) : (
                <>
                  <td>{row.bust}</td>
                  <td>{row.waist}</td>
                  <td>{row.hip}</td>
                  <td>{row.length}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.9 }}>
        در صورت نیاز به مشاوره اندازه، با پشتیبانی کافه لباس تماس بگیرید.
      </p>
    </Modal>
  )
}
