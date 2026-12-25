import Button from '../Button/Button.jsx'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import './CTA.css'

export default function CTA() {
  const { content } = useSiteData()
  const { title, description, button } = {title:'Let’s build your website.',description:'Have an idea? Let’s turn it into something real.',button:'Start Your Project →',...(content.cta||{})}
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
