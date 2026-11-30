import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function SectionHeading({
  eyebrow,
  title,
  text,
  action,
  center = false,
  className = '',
}) {
  return (
    <div className={`section-head ${center ? 'section-head--center' : ''} ${className}`.trim()}>
      <div className="section-head__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {title && <h2 className="section-title">{title}</h2>}
        {text && <p className="lede">{text}</p>}
      </div>
      {action && (
        <Link className="link-arrow" to={action.to}>
          {action.label}
          <Icon name="arrowLeft" size={16} />
        </Link>
      )}
    </div>
  )
}
