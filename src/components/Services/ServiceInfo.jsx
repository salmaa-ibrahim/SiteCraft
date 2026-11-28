import Button from '../Button/Button.jsx'
import ArrowIcon from './ArrowIcon.jsx'

// Remounted (via key) whenever the service changes, which replays the staggered text animation.
export default function ServiceInfo({ service }) {
  return (
    <div className="svc-info">
      <p className="svc-eyebrow">Service {service.number}</p>
      <h3 className="svc-title">{service.title}</h3>
      <p className="svc-desc">{service.description}</p>
      <Button to={service.ctaTo}>
        {service.ctaLabel}
        <ArrowIcon />
      </Button>
    </div>
  )
}
