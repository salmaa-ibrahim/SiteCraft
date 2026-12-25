import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Button from '../components/Button/Button.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import CTA from '../components/CTA/CTA.jsx'
import { useSiteData } from '../context/SiteDataContext.jsx'
import './Pages.css'

export default function Services() {
  const { services } = useSiteData()
  return (
    <>
      <Seo title="Services" description="Business websites, e-commerce, landing pages and portfolio websites from SiteCraft." />
      <div className="container page-hero"><SectionTitle as="h1" eyebrow="Services" title="From idea to website." text="Four ways we help businesses and creators get online." /></div>
      <div className="container service-details">
        {services.map((s) => (
          <Reveal key={s.number}>
            <article className="service-detail surface">
              <div><span className="eyebrow">{s.number}</span><h2>{s.title}</h2><p>{s.description}</p><Button to="/contact">Start Your Project</Button></div>
              <div><h3>Key benefits</h3><ul>{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul></div>
              <div><h3>Features</h3><ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
            </article>
          </Reveal>
        ))}
      </div>
      <CTA />
    </>
  )
}
