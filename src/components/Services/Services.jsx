import { useCallback, useEffect, useRef, useState } from 'react'
import './Services.css'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import ServicesBackdrop from './ServicesBackdrop.jsx'
import ServiceInfo from './ServiceInfo.jsx'
import ServiceCards from './ServiceCards.jsx'
import ServiceNav from './ServiceNav.jsx'
import ServiceProgress from './ServiceProgress.jsx'
import SlideCounter from './SlideCounter.jsx'

const SWIPE_MIN = 8

export default function Services() {
  const { showcaseServices: items } = useSiteData()
  const total = Math.max(items.length, 1)
  const [active, setActive] = useState(0)
  const [leavingIndex, setLeavingIndex] = useState(null)
  const [manual, setManual] = useState(false)
  const [hover, setHover] = useState(false)
  const [keyFocus, setKeyFocus] = useState(false)
  const [touching, setTouching] = useState(false)
  const [cardsHold, setCardsHold] = useState(false)
  const [inView, setInView] = useState(false)
  const activeRef = useRef(0)
  const rootRef = useRef(null)
  const touchStart = useRef(null)

  const goTo = useCallback((index, byUser = false) => {
    const next = (index + total) % total
    if (byUser) setManual(true)
    if (next === activeRef.current) return
    setLeavingIndex(activeRef.current)
    activeRef.current = next
    setActive(next)
  }, [])

  const next = useCallback(() => goTo(activeRef.current + 1, true), [goTo])
  const prev = useCallback(() => goTo(activeRef.current - 1, true), [goTo])
  const advance = useCallback(() => goTo(activeRef.current + 1, false), [goTo])

  // Drop the outgoing layer once its transition has finished.
  useEffect(() => {
    if (leavingIndex === null) return undefined
    const id = window.setTimeout(() => setLeavingIndex(null), 1300)
    return () => window.clearTimeout(id)
  }, [leavingIndex])

  // Warm the cache for the next background so the transition never waits on the network.
  useEffect(() => {
    const img = new Image()
    img.src = items[(active + 1) % total].background
  }, [active])

  // Autoplay only runs while the section is on screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return undefined }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const paused = hover || keyFocus || touching || cardsHold || !inView

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  }
  const onFocus = (e) => { if (e.target.matches?.(':focus-visible')) setKeyFocus(true) }
  const onBlur = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setKeyFocus(false) }

  const onTouchStart = (e) => {
    setTouching(true)
    const t = e.touches[0]
    // Cards scroll horizontally on their own; only swipe the scene from elsewhere.
    touchStart.current = e.target.closest?.('.svc-cards') ? null : { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    setTouching(false)
    const s = touchStart.current
    touchStart.current = null
    if (!s) return
    const t = e.changedTouches[0]
    const dx = t.clientX - s.x
    const dy = t.clientY - s.y
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)()
  }

  const service = items[active]
  const leaving = leavingIndex === null ? null : items[leavingIndex]

  return (
    <div className="container">
          <h2 className="eyebrow hero-reveal">Our services</h2>
          <h2 className="hero-reveal hero-reveal--delay-1">What we can build for you.</h2>
          <p className="hero-reveal hero-reveal--delay-1">Modern websites designed around your business and goals.</p>
<section
      ref={rootRef}
      className="svc"
      aria-roledescription="carousel"
      aria-label="Sitecraft services"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { setTouching(false); touchStart.current = null }}
    >
      {/* <h2 className="sr-only">Our services</h2> */}
      <ServicesBackdrop current={service} leaving={leaving} />

      <div className="svc-stage">
        <div className="svc-info-wrap" aria-live={manual ? 'polite' : 'off'}>
          <div className="svc-meta">
            <SlideCounter index={active} total={total} variant="meta" />
            <ServiceProgress id={service.id} paused={paused} onComplete={advance} />
          </div>
          <ServiceInfo key={service.id} service={service} />
        </div>

        <div className="svc-rail">
          <ServiceCards items={items} active={active} onSelect={(i) => goTo(i, true)} onHold={setCardsHold} />
          <ServiceNav onPrev={prev} onNext={next}>
            <ServiceProgress id={service.id} paused={paused} onComplete={advance} className="svc-progress--line" />
            <SlideCounter index={active} total={total} variant="large" />
          </ServiceNav>
        </div>
      </div>
    </section>
</div>
    
  )
}
