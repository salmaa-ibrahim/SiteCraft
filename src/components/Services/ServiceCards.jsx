import { useEffect, useRef } from 'react'
import ServicePreviewCard from './ServicePreviewCard.jsx'

const HOLD_AFTER_TOUCH_MS = 3000

export default function ServiceCards({ items, active, onSelect, onHold }) {
  const listRef = useRef(null)
  const releaseTimer = useRef(0)

  // Keep the active card in view when the list scrolls horizontally (mobile).
  useEffect(() => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth + 1) return
    const el = list.children[active]
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const max = list.scrollWidth - list.clientWidth
    const left = Math.min(max, Math.max(0, el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2))
    list.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [active])

  useEffect(() => () => window.clearTimeout(releaseTimer.current), [])

  // While a finger is on the list (and briefly after, for momentum) autoplay stays out of the way.
  const hold = () => { window.clearTimeout(releaseTimer.current); onHold(true) }
  const release = () => {
    window.clearTimeout(releaseTimer.current)
    releaseTimer.current = window.setTimeout(() => onHold(false), HOLD_AFTER_TOUCH_MS)
  }

  return (
    <ul
      className="svc-cards"
      ref={listRef}
      aria-label="Choose a service"
      onTouchStart={hold}
      onTouchEnd={release}
      onTouchCancel={release}
    >
      {items.map((service, index) => (
        <ServicePreviewCard key={service.id} service={service} isActive={index === active} onSelect={() => onSelect(index)} />
      ))}
    </ul>
  )
}
