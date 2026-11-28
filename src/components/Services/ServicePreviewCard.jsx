export default function ServicePreviewCard({ service, isActive, onSelect }) {
  return (
    <li className={`svc-card-item ${isActive ? 'is-active' : ''}`}>
      <button
        type="button"
        className="svc-card"
        onClick={onSelect}
        aria-current={isActive ? 'true' : undefined}
        aria-label={`${service.number}. ${service.title}`}
      >
        <img src={service.card} alt="" loading="lazy" decoding="async" draggable="false" style={{ objectPosition: service.cardFocus }} />
        <span className="svc-card-shade" />
        <span className="svc-card-copy">
          <span className="svc-card-num">{service.number}</span>
          <span className="svc-card-title">{service.title}</span>
        </span>
      </button>
    </li>
  )
}
