import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import './DigitalPresence.css'

/* ---------- Content ---------- */
const steps = [
  { n: '01', title: 'Discover', text: 'We understand your business and your goals.', icon: 'discover' },
  { n: '02', title: 'Design', text: 'We create a clean design that fits your brand.', icon: 'design' },
  { n: '03', title: 'Build', text: 'We turn the design into a fast, responsive website.', icon: 'build' },
  { n: '04', title: 'Launch', text: 'We test everything and get your website live.', icon: 'launch' },
]

// How far each desktop path segment sags below the straight line (px). Gives the wave of the reference.
const SAG = [0, 85, 10]

/* ---------- Line icons: charcoal lines + burgundy accents (class "acc") ---------- */
function StepIcon({ name }) {
  const base = { viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' }
  if (name === 'discover') {
    return (
      <svg {...base}>
        <g className="acc ic-rays">
          <path d="M32 3.5V8M15 10.5l3 3M49 10.5l-3 3M6.5 26H11M53 26h4.5" />
        </g>
        <path d="M32 14c-7 0-12 5.500-12 12 0 5 3 7.500 5 10.500 1 1.500 1.500 3 1.500 4.500V43h11v-1.500c0-1.500.5-3 1.500-4.500 2-3 5-5.500 5-10.500 0-6.500-5-12-12-12z" />
        <path d="M27 47h10M29.500 51.500h5" />
        <path className="acc" d="M26.500 25c0-3.500 2-6 5-6.500" />
      </svg>
    )
  }
  if (name === 'design') {
    return (
      <svg {...base}>
        <path className="acc" d="M10 29C12 11 52 11 54 29" strokeWidth="1.6" />
        <g className="ic-pen">
          <path d="M32 19.500l12.500 19L40.500 54h-17l-4-15.500z" />
          <circle cx="32" cy="38" r="3" />
          <path d="M32 41v13" />
        </g>
        <g className="acc" strokeWidth="2">
          <rect x="7.500" y="26.500" width="5" height="5" fill="var(--bg-secondary)" />
          <rect x="51.500" y="26.500" width="5" height="5" fill="var(--bg-secondary)" />
          <rect x="29.500" y="13" width="5" height="5" fill="var(--bg-secondary)" />
        </g>
      </svg>
    )
  }
  if (name === 'build') {
    return (
      <svg {...base} strokeWidth="2.8">
        <path className="ic-br-l" d="M21 20L7 32l14 12" />
        <path className="ic-br-r" d="M43 20l14 12-14 12" />
        <path d="M36 13l-8 38" />
      </svg>
    )
  }
  return (
    <svg {...base}>
      <g className="ic-rocket">
        <g transform="rotate(40 32 32)">
          <path className="acc ic-flame" d="M28 47q4 14 8 0z" fill="currentColor" />
          <path className="acc" d="M24 34L14 47l10-3zM40 34l10 13-10-3z" fill="currentColor" />
          <path d="M32 7c9 9 11 22 8 36H24C21 29 23 16 32 7z" />
          <circle cx="32" cy="25" r="4.500" />
        </g>
      </g>
    </svg>
  )
}

/* ---------- Path helper ---------- */
// One smooth sideways curve between two circle centres; `sag` bends it down like the reference.
function curve(a, b, sag) {
  const mx = (b.x - a.x) * 0.5
  return `C ${a.x + mx} ${a.y + sag} ${b.x - mx} ${b.y + sag} ${b.x} ${b.y}`
}

/* ---------- Component ---------- */
export default function Process() {
  const headRef = useRef(null)
  const trackRef = useRef(null)
  const circleRefs = useRef([])
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const maskId = 'process-mask-' + uid
  const gradId = 'process-grad-' + uid

  const [headIn, setHeadIn] = useState(false)
  const [shown, setShown] = useState([false, false, false, false])
  const [hovered, setHovered] = useState(-1)
  const [geo, setGeo] = useState({ w: 0, h: 0, full: '', segs: [], arrow: null })

  /* Heading reveal */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setHeadIn(true); return }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHeadIn(true); obs.disconnect() } }, { threshold: 0.4 })
    obs.observe(headRef.current)
    return () => obs.disconnect()
  }, [])

  /* Scroll reveal: one trigger when the journey scrolls into view (all screen sizes).
     CSS delays then stagger the steps 01 -> 04 and the path draws along with them. */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setShown([true, true, true, true]); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown([true, true, true, true]); obs.disconnect() }
    }, { threshold: 0.3, rootMargin: '0px 0px -8% 0px' })
    obs.observe(trackRef.current)
    return () => obs.disconnect()
  }, [])

  /* Measure the number circles, build the path through them and the launch arrow.
     Everything is multiplied by k so the whole composition scales down on small screens. */
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const tr = track.getBoundingClientRect()
      // Use layout offsets (not getBoundingClientRect) so the cards' reveal slide and tilt don't skew the points.
      const pts = circleRefs.current.map((c) => {
        let x = c.offsetWidth / 2, y = c.offsetHeight / 2, el = c
        while (el && el !== track) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent }
        return { x, y }
      })
      if (pts.length < 4 || !tr.width) return
      const k = Math.min(1, tr.width / 1180)
      const segs = []
      for (let i = 0; i < pts.length - 1; i++) segs.push(`M ${pts[i].x} ${pts[i].y} ${curve(pts[i], pts[i + 1], (SAG[i] || 0) * k)}`)
      const full = `M ${pts[0].x} ${pts[0].y} ` + pts.slice(1).map((p, i) => curve(pts[i], p, (SAG[i] || 0) * k)).join(' ')

      const p = pts[3]
      const ex = Math.min(p.x + 270 * k, tr.width - 4)
      const sx = Math.min(p.x + 85 * k, ex - 80 * k)
      const sy = p.y - 8 * k
      const ey = p.y - 62 * k
      const cx = sx + (ex - sx) * 0.55, cy = sy + 6 * k
      const angle = (Math.atan2(ey - cy, ex - cx) * 180) / Math.PI
      const arrow = { d: `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`, ex, ey, angle, sx, k: Math.max(k, 0.55) }
      setGeo({ w: tr.width, h: tr.height, full, segs, arrow })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure)
    return () => ro.disconnect()
  }, [])

  const lastShown = shown.lastIndexOf(true)
  const progress = lastShown < 0 ? 0 : lastShown / (steps.length - 1)
  const hlSegs = hovered < 0 ? [] : [hovered - 1, hovered].filter((i) => i >= 0 && i < steps.length - 1)

  return (
    <section className="section process" aria-labelledby={'process-title-' + uid}>
      <div className="container">
        <header className={`process-head ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="process-eyebrow"><span className="process-rule" /><span>Our Process</span><span className="process-rule" /></div>
          <h2 id={'process-title-' + uid}>
            From idea to{' '}
            <span className="process-launch">
              launch<span className="process-dot">.</span>
              {/* <svg className="process-swoosh" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id={'sw-' + uid} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="var(--accent)" stopOpacity="0.25" />
                    <stop offset="1" stopColor="var(--accent)" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path d="M4 40C50 14 120 4 214 14" pathLength="1" fill="none" stroke={`url(#sw-${uid})`} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg> */}
            </span>
          </h2>
          <p>We turn your idea into a modern website, step by step.</p>
        </header>

        <div className="process-track" ref={trackRef}>
          {geo.full && (
            <svg className="process-svg" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true" focusable="false">
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={geo.w} height={geo.h}>
                  <path className="process-draw" d={geo.full} pathLength="1" fill="none" stroke="#fff" strokeWidth="10"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }} />
                </mask>
                <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1={geo.arrow.sx} y1="0" x2={geo.arrow.ex} y2="0">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.15" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path className="process-guide" d={geo.full} fill="none" />
              <g mask={`url(#${maskId})`}>
                <path className="process-dash" d={geo.full} fill="none" />
                {geo.segs.map((d, i) => (
                  <path key={i} className={`process-hl ${hlSegs.includes(i) ? 'on' : ''}`} d={d} fill="none" />
                ))}
              </g>
              <g className={`process-fly ${shown[3] ? 'on' : ''}`}>
                <path className="process-fly-line" d={geo.arrow.d} pathLength="1" fill="none" stroke={`url(#${gradId})`} strokeLinecap="round" />
                <path className="process-fly-head" d="M-12 -8L0 0l-12 8" transform={`translate(${geo.arrow.ex} ${geo.arrow.ey}) rotate(${geo.arrow.angle}) scale(${geo.arrow.k})`} fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          )}

          <ol className="process-steps">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className={`process-step ${shown[i] ? 'in' : ''}`}
                style={{ '--i': i }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(-1)}
              >
                {i === 0 && (
                  <svg className="process-sparks" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                    <path d="M4 28l7-3M8 15l6 5M20 6l2 8" fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                )}
                <span className="process-num" ref={(el) => (circleRefs.current[i] = el)} aria-hidden="true">
                  <span>{s.n}</span>
                </span>
                <div className="process-tilt">
                  <div className="process-lift">
                    <article className="process-card">
                      <span className="process-icon"><StepIcon name={s.icon} /></span>
                      <h3><span className="sr-only">Step {s.n}: </span>{s.title}</h3>
                      <p>{s.text}</p>
                    </article>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="process-cta">
          <Button to="/contact">
            Ready to build something great? <span className="process-arrow" aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </section>
  )
}