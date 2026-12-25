import SectionTitle from '../SectionTitle/SectionTitle.jsx'
import TestimonialCard from '../TestimonialCard/TestimonialCard.jsx'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import './Testimonials.css'

// Hidden until real, published testimonials exist.
export default function Testimonials() {
  const { testimonials } = useSiteData()
  const published = testimonials.filter((t) => t.published)
  if (published.length === 0) return null
  return (
    <section className="section">
      <div className="container">
        <SectionTitle title="What our clients say." />
        <div className="testimonials-grid">{published.map((t) => <TestimonialCard key={t.id} {...t} />)}</div>
      </div>
    </section>
  )
}
