import { useMemo } from 'react'
import Button from '../Button/Button.jsx'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import './Hero.css'

// Mobile-only line breaks for the default headline (matches the approved mobile design):
// "We build / websites that / help your business / to grow"
const MOBILE_BREAKS_AFTER = [1, 3, 6]
const DEFAULT_WORD_COUNT = 9

export default function Hero() {
  const { content } = useSiteData()
  const { title, subtitle, cta } = { ...{title:'We build websites that help your business to grow.',subtitle:'Modern. Fast. Reliable. Built for success.',cta:'Start Your Project'}, ...(content.hero||{}) }

  // Split the headline into words so each one can be revealed with its own delay.
  // The text stays real, selectable HTML inside a single <h1>.
  const words = useMemo(() => {
    const list = title.trim().split(/\s+/)
    const useBreaks = list.length === DEFAULT_WORD_COUNT
    return list.map((raw, i) => {
      const emphasis = /^grow\W*$/i.test(raw)
      return {
        text: emphasis ? raw.replace(/\W+$/, '') : raw,
        emphasis,
        breakAfter: useBreaks && MOBILE_BREAKS_AFTER.includes(i),
      }
    })
  }, [title])

  // Staggered timeline (seconds)
  const EYEBROW_AT = 0.15
  const WORDS_START = 0.35
  const WORD_STEP = 0.085
  const lastWordAt = WORDS_START + (words.length - 1) * WORD_STEP
  const subtitleAt = lastWordAt + 0.75
  const buttonsAt = subtitleAt + 0.3

  return (
    <section className="hero">
      <div className="hero-stage">
        {/* Decorative wall + desk photo (no lamp, no text). Portrait version on phones. */}
        <div className="hero-media" aria-hidden="true">
          <picture>
            <source media="(max-width: 600px)" srcSet="/images/hero/hero-mobile.webp" width="900" height="1350" />
            <img
              src="/images/hero/hero-desktop.webp"
              width="1600"
              height="900"
              alt=""
              decoding="async"
              fetchpriority="high"
            />
          </picture>
        </div>

        {/* Independent animated lamp layer: warm light on the wall + the pendant lamp */}
        <div className="hero-lamp-layer" aria-hidden="true">
          <div className="hero-glow" />
          <div className="hero-lamp">
            <img src="/images/hero/lamp.webp" width="640" height="955" alt="" decoding="async" />
          </div>
        </div>

        <div className="container hero-grid">
          <div className="hero-text">
            <span className="eyebrow hero-reveal" style={{ '--d': `${EYEBROW_AT}s` }}>
              Web Design &amp; Development Studio
            </span>

            <h1>
              {words.map((w, i) => (
                <span key={i}>
                  <span
                    className={`hero-word ${w.emphasis ? 'hero-word--grow' : ''}`}
                    style={{ '--d': `${(WORDS_START + i * WORD_STEP + (w.emphasis ? 0.12 : 0)).toFixed(3)}s` }}
                  >
                    {w.text}
                  </span>
                  {' '}
                  {w.breakAfter && <span className="hero-br" />}
                </span>
              ))}
            </h1>

            <p className="hero-reveal" style={{ '--d': `${subtitleAt.toFixed(2)}s` }}>{subtitle}</p>

            <div className="hero-buttons hero-reveal" style={{ '--d': `${buttonsAt.toFixed(2)}s` }}>
              <Button to="/contact">{cta}</Button>
              <Button to="/work" variant="secondary">View Our Work</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
