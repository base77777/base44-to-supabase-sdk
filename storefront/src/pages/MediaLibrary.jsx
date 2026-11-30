import { useCallback, useEffect, useRef, useState } from 'react'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { useStore } from '../context/StoreContext'
import { toFaDigits } from '../lib/format'

const formatBytes = (bytes) => {
  const value = Number(bytes) || 0
  if (value < 1024) return `${toFaDigits(Math.round(value))} بایت`
  const units = ['کیلوبایت', 'مگابایت', 'گیگابایت']
  let size = value / 1024
  let unit = 0
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024
    unit += 1
  }
  const rounded = size >= 10 || unit === units.length - 1 ? size.toFixed(1) : size.toFixed(2)
  return `${toFaDigits(rounded)} ${units[unit]}`
}

const formatSpeed = (bytesPerSecond) =>
  bytesPerSecond ? `${formatBytes(bytesPerSecond)} بر ثانیه` : '—'

const percentLabel = (percent) => (percent === null || percent === undefined ? '—' : `${toFaDigits(Math.floor(percent))}٪`)

const statusText = {
  queued: 'در صف دریافت…',
  downloading: 'در حال دریافت از مبدأ',
  saving: 'در حال ذخیره در کتابخانه',
  done: 'ذخیره شد',
  error: 'خطا',
}

function ProgressRow({ title, note, percent, active }) {
  return (
    <div className="media-progress">
      <div className="media-progress__head">
        <span>{title}</span>
        <span className="media-progress__value">{note}</span>
      </div>
      <div className={`media-bar${active && (percent === null || percent === undefined) ? ' is-indeterminate' : ''}`}>
        <span
          className="media-bar__fill"
          style={{ width: percent === null || percent === undefined ? '100%' : `${Math.min(100, percent)}%` }}
        />
      </div>
    </div>
  )
}

export default function MediaLibrary() {
  const { notify } = useStore()
  const [url, setUrl] = useState('')
  const [job, setJob] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [assets, setAssets] = useState([])
  const [limits, setLimits] = useState(null)
  const pollRef = useRef(null)

  const loadAssets = useCallback(async () => {
    try {
      const response = await fetch('/api/media/assets')
      const data = await response.json()
      if (response.ok) {
        setAssets(data.assets || [])
        setLimits(data.limits || null)
      }
    } catch {
      /* the library list is optional */
    }
  }, [])

  useEffect(() => {
    loadAssets()
    return () => clearInterval(pollRef.current)
  }, [loadAssets])

  const stopPolling = () => {
    clearInterval(pollRef.current)
    pollRef.current = null
  }

  const poll = useCallback(
    (jobId) => {
      stopPolling()
      pollRef.current = setInterval(async () => {
        try {
          const response = await fetch(`/api/media/jobs/${jobId}`)
          const data = await response.json()
          if (!response.ok) return
          setJob(data.job)
          if (data.job.status === 'done' || data.job.status === 'error') {
            stopPolling()
            setBusy(false)
            if (data.job.status === 'done') {
              notify('فایل در کتابخانه رسانه ذخیره شد')
              loadAssets()
            } else {
              setError(data.job.error || 'دریافت فایل ناموفق بود')
            }
          }
        } catch {
          /* transient network hiccup while polling */
        }
      }, 500)
    },
    [loadAssets, notify],
  )

  const startImport = async (event) => {
    event.preventDefault()
    if (busy) return
    setError('')
    setJob(null)
    setBusy(true)
    try {
      const response = await fetch('/api/media/import', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'شروع دریافت ناموفق بود')
      setJob(data.job)
      poll(data.job.id)
    } catch (importError) {
      setBusy(false)
      setError(importError.message)
    }
  }

  const copyLink = async (publicUrl) => {
    const absolute = new URL(publicUrl, window.location.origin).toString()
    try {
      await navigator.clipboard.writeText(absolute)
      notify('لینک عمومی کپی شد')
    } catch {
      notify(absolute)
    }
    return absolute
  }

  const publicUrl = job?.publicUrl ? new URL(job.publicUrl, window.location.origin).toString() : ''
  const downloadPercent = job?.download?.percent
  const savePercent = job?.save?.percent

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'کتابخانه رسانه' }]} />
          <h1 className="page-head__title">کتابخانه رسانه</h1>
          <p className="page-head__lede">
            آدرس مستقیم فایل را بدهید؛ سرور آن را از مبدأ دریافت و در کتابخانه رسانه فروشگاه ذخیره
            می‌کند. دانلود در مرورگر انجام نمی‌شود و کیفیت فایل به‌صورت بایت‌به‌بایت حفظ می‌شود.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="media-shell">
          <form className="export-card media-form" onSubmit={startImport}>
            <label className="field" htmlFor="media-url">
              <span className="eyebrow">آدرس مستقیم فایل</span>
              <input
                id="media-url"
                className="input media-input"
                dir="ltr"
                type="url"
                inputMode="url"
                placeholder="https://…/video.mp4"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                required
              />
            </label>

            <div className="media-actions">
              <button type="submit" className="btn" disabled={busy || !url.trim()}>
                <Icon name="package" size={18} />
                {busy ? 'در حال دریافت…' : 'دریافت و ذخیره'}
              </button>
              {limits && (
                <span className="media-hint">
                  سقف هر فایل: {formatBytes(limits.maxBytes)} · ذخیره‌سازی روی فضای سرور
                </span>
              )}
            </div>

            {error && <p className="media-error">{error}</p>}
          </form>

          {job && (
            <div className="export-card media-job">
              <div className="media-job__head">
                <span className="eyebrow">وضعیت دریافت</span>
                <span className={`media-badge media-badge--${job.status}`}>{statusText[job.status]}</span>
              </div>

              <ProgressRow
                title="دانلود از مبدأ"
                note={`${formatBytes(job.download.receivedBytes)}${
                  job.download.totalBytes ? ` از ${formatBytes(job.download.totalBytes)}` : ''
                } · ${percentLabel(downloadPercent)} · ${formatSpeed(job.download.bytesPerSecond)}`}
                percent={job.status === 'downloading' ? downloadPercent : job.download.receivedBytes ? 100 : null}
                active={job.status === 'downloading'}
              />

              <ProgressRow
                title="ذخیره در کتابخانه (آپلود)"
                note={`${formatBytes(job.save.receivedBytes)}${
                  job.save.totalBytes ? ` از ${formatBytes(job.save.totalBytes)}` : ''
                } · ${percentLabel(savePercent)}`}
                percent={job.status === 'saving' ? savePercent : job.status === 'done' ? 100 : 0}
                active={job.status === 'saving'}
              />

              {job.status === 'done' && publicUrl && (
                <div className="media-result">
                  <span className="eyebrow">لینک عمومی فایل</span>
                  <div className="media-url">
                    <code dir="ltr">{publicUrl}</code>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => copyLink(job.publicUrl)}>
                      کپی لینک
                    </button>
                  </div>
                  {job.contentType?.startsWith('video') && (
                    <video className="media-video" src={job.publicUrl} controls playsInline preload="metadata" />
                  )}
                  <p className="form-note">
                    حجم فایل: {formatBytes(job.size)} · نوع: {job.contentType || 'نامشخص'} · نام: {job.filename}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="export-card media-assets">
            <div className="media-job__head">
              <span className="eyebrow">فایل‌های ذخیره‌شده</span>
              <span className="media-hint">{toFaDigits(assets.length)} فایل</span>
            </div>

            {assets.length === 0 ? (
              <p className="media-hint">هنوز فایلی در کتابخانه ذخیره نشده است.</p>
            ) : (
              <ul className="media-list">
                {assets.map((asset) => (
                  <li key={asset.id} className="media-list__row">
                    <div className="media-list__meta">
                      <strong dir="ltr">{asset.filename}</strong>
                      <span>
                        {formatBytes(asset.size)} · {asset.contentType}
                      </span>
                    </div>
                    <div className="media-list__actions">
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => copyLink(asset.publicPath)}>
                        کپی لینک
                      </button>
                      <a className="btn btn--ghost btn--sm" href={asset.publicPath} target="_blank" rel="noreferrer">
                        مشاهده
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <p className="form-note">
              فایل‌ها در پوشه‌ی <code dir="ltr">storefront/media</code> روی سرور نگهداری و از مسیر{' '}
              <code dir="ltr">/media/&lt;file&gt;</code> سرو می‌شوند؛ برای انتشار نهایی همین مسیر را روی
              دامنه‌ی فروشگاه (یا کتابخانه رسانه وردپرس) قرار دهید.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
