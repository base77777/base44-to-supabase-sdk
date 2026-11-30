import { site } from '../../data/site'

const socialShort = { Instagram: 'IG', Telegram: 'TG', WhatsApp: 'WA', Pinterest: 'PT' }

export default function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="container announce__inner">
        <div className="ticker">
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <div className="ticker__item" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {site.announcements.map((message) => (
                  <span key={message}>{message}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="announce__socials">
          {site.socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
            >
              {socialShort[social.label] ?? social.label.slice(0, 2)}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
