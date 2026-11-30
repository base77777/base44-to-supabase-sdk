import { useState } from 'react'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Icon from '../components/ui/Icon'
import { site } from '../data/site'

const initialForm = { name: '', contact: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'نام خود را وارد کنید.'
    if (!form.contact.trim()) nextErrors.contact = 'ایمیل یا شماره تماس را وارد کنید.'
    if (form.message.trim().length < 10) nextErrors.message = 'متن پیام باید حداقل ۱۰ کاراکتر باشد.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSent(true)
    setForm(initialForm)
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <Breadcrumbs items={[{ label: 'صفحه اصلی', to: '/' }, { label: 'تماس با ما' }]} />
          <h1 className="page-head__title">تماس با ما</h1>
          <p className="page-head__lede">
            برای مشاوره‌ی اندازه، پیگیری سفارش یا هر پرسشی درباره‌ی کالکشن‌ها، کنار شما هستیم.
          </p>
        </div>
      </div>

      <div className="container page-body">
        <div className="contact-grid">
          <div className="contact-list">
            <div className="contact-list__item">
              <span>آدرس بوتیک</span>
              <strong>{site.contact.address}</strong>
            </div>
            <div className="contact-list__item">
              <span>تلفن</span>
              <a href={site.contact.phoneHref}>
                <strong>{site.contact.phone}</strong>
              </a>
            </div>
            <div className="contact-list__item">
              <span>ایمیل</span>
              <a href={`mailto:${site.contact.email}`}>
                <strong>{site.contact.email}</strong>
              </a>
            </div>
            <div className="contact-list__item">
              <span>ساعات پاسخگویی</span>
              <strong>{site.contact.hours}</strong>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
              {site.socials.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="tag-btn">
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form">
            {sent ? (
              <div className="empty-state" style={{ border: 0, background: 'transparent', padding: 0 }}>
                <Icon name="check" size={28} />
                <h3>پیام شما ثبت شد</h3>
                <p>
                  در ساعات کاری، تیم پشتیبانی کافه لباس پاسخ می‌دهد. در نسخه‌ی نمایشی، ارسال ایمیل
                  واقعی انجام نمی‌شود.
                </p>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>
                  ارسال پیام دیگر
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate style={{ display: 'grid', gap: 16 }}>
                <h2 className="section-title" style={{ fontSize: '1.2rem' }}>
                  پیام خود را بنویسید
                </h2>
                <div className="form-grid">
                  <label className="field">
                    <span className="field__label">نام و نام خانوادگی</span>
                    <input
                      className="input"
                      value={form.name}
                      onChange={(event) => setField('name', event.target.value)}
                      placeholder="مثلاً سارا محمدی"
                    />
                    {errors.name && <span className="field__error">{errors.name}</span>}
                  </label>
                  <label className="field">
                    <span className="field__label">ایمیل یا شماره تماس</span>
                    <input
                      className="input"
                      value={form.contact}
                      onChange={(event) => setField('contact', event.target.value)}
                      placeholder="ایمیل یا ۰۹۱۲…"
                    />
                    {errors.contact && <span className="field__error">{errors.contact}</span>}
                  </label>
                </div>
                <label className="field">
                  <span className="field__label">موضوع</span>
                  <input
                    className="input"
                    value={form.subject}
                    onChange={(event) => setField('subject', event.target.value)}
                    placeholder="مشاوره اندازه، پیگیری سفارش…"
                  />
                </label>
                <label className="field">
                  <span className="field__label">متن پیام</span>
                  <textarea
                    className="textarea"
                    value={form.message}
                    onChange={(event) => setField('message', event.target.value)}
                    placeholder="پیام خود را بنویسید…"
                  />
                  {errors.message && <span className="field__error">{errors.message}</span>}
                </label>
                <button type="submit" className="btn btn--block">
                  ارسال پیام
                </button>
                <p className="form-note">
                  این فرم برای پیش‌نمایش طراحی است؛ برای دریافت واقعی پیام‌ها باید به سرویس ایمیل یا
                  فرم ووکامرس متصل شود.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
