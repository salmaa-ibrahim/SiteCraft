import './AboutIntro.css'
import { useSiteData } from '../../context/SiteDataContext.jsx'

// First section of the About page: big red heading,
// a faint grid and the workspace image as the section background.
// Uses <header> (not <section>) so the section-shade rhythm in index.css
// keeps working for the sections that follow it.
export default function AboutIntro() {
  const { content } = useSiteData()
  const about = content.about || {}
  return (
    <header className="about-intro">
      {/* <div className="about-intro__grid-bg" aria-hidden="true" /> */}
      <div className="about-intro__bg-img" aria-hidden="true" />

      <div className="container about-intro__inner">
        <div className="about-intro__text">
          <h1 className="about-intro__title">
            <span>About</span>
            <span>Sitecraft</span>
          </h1>
          <h2 className="about-intro__lead">{about.title || 'We turn ideas into websites that work.'}</h2>
          <span className="about-intro__rule" aria-hidden="true" />
          <p className="about-intro__desc">
{about.description || 'Sitecraft is a web design and development studio that helps businesses build their online presence. We create modern, user-friendly websites that bring ideas to life and help businesses grow.'}
          </p>
        </div>

      </div>

      <div className="container">
        <p className="about-intro__keywords">
          Design. <span>Develop.</span> Grow.
        </p>
      </div>
    </header>
  )
}
