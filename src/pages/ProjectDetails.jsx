import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo/Seo.jsx'
import Button from '../components/Button/Button.jsx'
import CTA from '../components/CTA/CTA.jsx'
import NotFound from './NotFound.jsx'
import { useSiteData } from '../context/SiteDataContext.jsx'
import './ProjectDetails.css'

function Screenshot({ src, alt, kind }) {
  return src
    ? <img className={`shot shot-${kind}`} src={src} alt={alt} loading="lazy" />
    : <div className={`shot shot-${kind} shot-empty`} role="img" aria-label={alt}>Screenshot coming soon</div>
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const { projects } = useSiteData()
  const project = projects.find((p) => p.slug === slug && p.showCaseStudy)
  if (!project) return <NotFound />
  const { title, category, tagline, challenge, approach, features, technologies, screenshots, liveUrl } = project

  return (
    <>
      <Seo title={`${title} case study`} description={tagline} />
      <article>
        <header className="container page-hero">
          <Link to="/work" className="back">← All work</Link> <br />
          <span className="eyebrow">{category}</span>
          <h1>{title}</h1>
          <p>{tagline}</p>
          {liveUrl && <Button href={liveUrl} target="_blank" rel="noreferrer">Visit live website ↗</Button>}
        </header>
        <div className="container case-body">
          {/* <section><h2>The Challenge</h2><p>{challenge}</p></section> */}
          {/* <section><h2>Our Approach</h2><p>{approach}</p></section> */}
          <section><h2>Features</h2><ul className="check-list">{features.map((f) => <li key={f}>{f}</li>)}</ul></section>
          <section><h2>Technologies</h2><ul className="tags">{technologies.map((t) => <li key={t}>{t}</li>)}</ul></section>
        </div>
        <section className="container shots" aria-label="Screenshots">
          <Screenshot kind="desktop" src={screenshots.desktop} alt={`${title} on desktop`} />
          <Screenshot kind="mobile" src={screenshots.mobile} alt={`${title} on mobile`} />
        </section>
      </article>
      <CTA />
    </>
  )
}
