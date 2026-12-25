import { useCallback, useEffect, useRef, useState } from 'react'
import SectionTitle from '../SectionTitle/SectionTitle.jsx'
import ProjectCard from '../ProjectCard/ProjectCard.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import Button from '../Button/Button.jsx'
import './Portfolio.css'

// Horizontal showcase: native scroll (touch swipe, trackpad, keyboard) with scroll-snap.
// The next card always peeks in; the edge fades only while there is more to scroll to.
export default function Portfolio({ homeOnly = false }) {
  const { projects } = useSiteData()
  const list = homeOnly ? projects.filter((project) => project.showOnHomepage) : projects
  const trackRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  const updateEdges = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    setEdge({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4 })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    updateEdges()
    track.addEventListener('scroll', updateEdges, { passive: true })
    const ro = 'ResizeObserver' in window ? new ResizeObserver(updateEdges) : null
    ro?.observe(track)
    return () => { track.removeEventListener('scroll', updateEdges); ro?.disconnect() }
  }, [updateEdges, list.length])

  const scrollByCard = (dir) => {
    const track = trackRef.current
    const card = track?.querySelector('.portfolio-slide')
    if (!card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' })
  }

  const scrollable = !(edge.start && edge.end)

  return (
    <section className="section portfolio-section" aria-label="Selected projects">
      <div className="container">
        <div className="portfolio-heading">
          <SectionTitle eyebrow="Projects" title="Work we’re proud of." />
          <div className="portfolio-aside">
            <p className="portfolio-intro">A closer look at the websites we’ve brought to life.</p>
            {scrollable && (
              <div className="portfolio-nav">
                <button type="button" aria-label="Previous project" onClick={() => scrollByCard(-1)} disabled={edge.start}><span aria-hidden="true">←</span></button>
                <button type="button" aria-label="Next project" onClick={() => scrollByCard(1)} disabled={edge.end}><span aria-hidden="true">→</span></button>
              </div>
            )}
          </div>
        </div>
      </div>

      {list.length > 0 ? (
        <div className={`portfolio-showcase${edge.end ? '' : ' has-more-end'}${edge.start ? '' : ' has-more-start'}`}>
          <div className="portfolio-track" ref={trackRef} tabIndex="0" role="region" aria-label="Project showcase, scroll horizontally for more">
            {list.map((project, index) => (
              <div className="portfolio-slide" key={`${project.id}-${index}`}>
                <Reveal delay={Math.min(index, 4) * 110} className="portfolio-reveal"><ProjectCard project={project} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="container"><p className="portfolio-empty">New projects are on the way. Check back soon.</p></div>
      )}

      {homeOnly && <div className="container portfolio-more"><Button to="/work" variant="secondary">See all work</Button></div>}
    </section>
  )
}
