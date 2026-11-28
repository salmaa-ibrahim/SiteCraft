import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Portfolio from '../components/Portfolio/Portfolio.jsx'
import CTA from '../components/CTA/CTA.jsx'
import './Pages.css'

export default function PortfolioPage() {
  return (
    <>
      <Seo title="Work" description="Selected websites designed and built by SiteCraft." />
      <div className="container page-hero"><SectionTitle as="h1" eyebrow="Our work" title="Websites built for real businesses." /></div>
      <div className="work-page"><Portfolio /></div>
      <CTA />
    </>
  )
}
