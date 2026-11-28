import { AUTOPLAY_MS } from '../../data/servicesShowcase.js'

// Visual timer that also drives autoplay: when the fill finishes, the next slide is requested.
// Pausing the CSS animation pauses autoplay, and a hidden (display:none) copy never fires.
export default function ServiceProgress({ id, paused, onComplete, className = '' }) {
  return (
    <div className={`svc-progress ${className}`} aria-hidden="true">
      <span
        key={id}
        className="svc-progress-fill"
        data-paused={paused}
        style={{ '--svc-dur': `${AUTOPLAY_MS}ms` }}
        onAnimationEnd={onComplete}
      />
    </div>
  )
}
