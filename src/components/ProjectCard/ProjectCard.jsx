import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './ProjectCard.css'

const ArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export default function ProjectCard({ project }) {
  const { slug, title, category, description, image, technologies = [], tags = [], showCaseStudy, liveUrl } = project
  const target = showCaseStudy ? `/projects/${slug}` : liveUrl
  const stack = (technologies.length ? technologies : tags).slice(0, 3)
  const descriptionRef = useRef(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)

  useEffect(() => {
    const element = descriptionRef.current
    if (!element || !description) return

    const checkOverflow = () => {
      if (!isExpanded) setCanExpand(element.scrollHeight > element.clientHeight + 1)
    }

    checkOverflow()
    const observer = new ResizeObserver(checkOverflow)
    observer.observe(element)
    return () => observer.disconnect()
  }, [description, isExpanded])

  // The same destination is used by the corner icon (decorative, mouse/touch) and the labelled button.
  const open = (children, props) => (showCaseStudy
    ? <Link to={target} {...props}>{children}</Link>
    : <a href={target} target="_blank" rel="noreferrer" {...props}>{children}</a>)

  return (
    <article className="project-card">
      {image && <img className="project-card__ambient" src={image} alt="" aria-hidden="true" loading="lazy" draggable="false" />}

      <div className="project-card__media">
        {image ? (
          <img src={image} alt={`${title} website preview`} loading="lazy" draggable="false" />
        ) : (
          <div className="project-placeholder" role="img" aria-label={`${title} website preview placeholder`}>
            <span>{title}</span>
          </div>
        )}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__open"
            aria-label={`Open ${title} live website in a new tab`}
            title="Visit live website"
          >
            <ArrowUpRight />
          </a>
        )}
      </div>

      <div className="project-card__body">
        <h3>{title}</h3>
        <p
          ref={descriptionRef}
          className={`project-card__description${isExpanded ? ' is-expanded' : ''}`}
        >
          {description}
        </p>
        {canExpand && (
          <button
            type="button"
            className="project-card__read-more"
            onClick={() => setIsExpanded((expanded) => !expanded)}
            aria-expanded={isExpanded}
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>

      <dl className="project-card__facts">
        <div>
          <dt>Type</dt>
          <dd>{category}</dd>
        </div>
        {stack.length > 0 && (
          <div>
            <dt>Built with</dt>
            <dd>{stack.join(' · ')}</dd>
          </div>
        )}
      </dl>

      {target && open(<>View Project <ArrowUpRight /></>, { className: 'project-card__link', 'aria-label': `View ${title} project` })}
    </article>
  )
}
