import Button from '../Button/Button.jsx'
import { siteContent } from '../../data/siteContent.js'
import './CTA.css'

export default function CTA() {
  const { title, description, button } = siteContent.cta
  return (
    <section className="section">
      <div className="container">
        <div className="cta-box">
          <h2>{title}</h2>
          <p>{description}</p>
          <Button to="/contact" variant="light">{button}</Button>
        </div>
      </div>
    </section>
  )
}
