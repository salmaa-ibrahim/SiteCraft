// Each layer = a blurred, dimmed copy that fills the section (ambient) + the complete image
// (object-fit: contain, never cropped). Only the current and the leaving layer are mounted.
function Layer({ service, className, priority }) {
  return (
    <div className={`svc-bg ${className}`}>
      <img className="svc-ambient" src={service.background} alt="" draggable="false" />
      <div className="svc-frame">
        <img className="svc-main" src={service.background} alt="" decoding="async" fetchpriority={priority ? 'high' : undefined} draggable="false" />
      </div>
    </div>
  )
}

export default function ServicesBackdrop({ current, leaving }) {
  return (
    <div className="svc-backdrop" aria-hidden="true">
      {leaving && <Layer key={`out-${leaving.id}`} service={leaving} className="svc-bg--out" />}
      <Layer key={current.id} service={current} className="svc-bg--in" priority />
      <div className="svc-scrim" />
    </div>
  )
}
