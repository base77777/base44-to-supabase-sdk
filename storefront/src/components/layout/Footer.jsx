import { useState } from 'react'
import { Link } from 'react-router-dom'
import { footerGroups, site, trustBadges } from '../../data/site'
import Icon from '../ui/Icon'

const socialShort = { Instagram: 'IG', Telegram: 'TG', WhatsApp: 'WA', Pinterest: 'PT' }

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="logo footer__logo">
            <span className="logo__en">Cafe Lebas</span>
            <span className="logo__fa">کافه لباس</span>
          </Link>
          <p className="footer__about">{site.description}</p>

          {subscribed ? (
            <p className="newsletter__success">
              <Icon name="check" size={16} /> عضویت شما ثبت شد.
            </p>
          ) : (
            <form className="newsletter-mini" onSubmit={subscribe}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ایمیل برای دریافت خبرنامه"
                aria-label="ایمیل خبرنامه"
                required
              />
              <button type="submit" aria-label="عضویت در خبرنامه">
                <Icon name="arrowLeft" size={18} />
              </button>
            </form>
          )}

          <div className="socials">
            {site.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                {socialShort[social.label] ?? social.label.slice(0, 2).toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="footer__title">{group.title}</h3>
            <div className="footer__links">
              {group.links.map((link) => (
                <Link key={`${group.title}-${link.label}`} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        <div>
          <h3 className="footer__title">تماس با ما</h3>
          <div className="footer__contact">
            <span>{site.contact.address}</span>
            <a href={site.contact.phoneHref}>
              <strong>{site.contact.phone}</strong>
            </a>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <span>{site.contact.hours}</span>
          </div>
          <div className="footer__badges" style={{ marginTop: 20 }}>
            {trustBadges.map((badge) => (
              <div className="badge-slot" key={badge.title}>
                <span>{badge.title}</span>
                <span style={{ opacity: 0.6 }}>{badge.caption}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} کافه لباس — تمامی حقوق محفوظ است.</span>
        <div className="footer__pay">
          <span>پرداخت امن</span>
          <span>درگاه بانکی</span>
          <Link to="/terms">قوانین و مقررات</Link>
        </div>
      </div>
    </footer>
  )
}
