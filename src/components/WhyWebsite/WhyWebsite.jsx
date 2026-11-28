import SectionTitle from '../SectionTitle/SectionTitle.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './WhyWebsite.css'

const benefits = [
  'Professional online presence',
  'More credibility',
  'Full control over your brand',
  'Better customer journey',
  '24/7 online presence',
]

export default function WhyWebsite() {
  return (
    <section className="section why-website">
      <div className="container why-grid">
        <div className="why-statement">
          <SectionTitle
            eyebrow="Why a website?"
            title="Your Instagram is not your website."
            text="Social media builds attention. Your website builds credibility."
          />
        </div>
        <ul className="why-list">
          {benefits.map((b, i) => (
            <Reveal key={b} delay={i * 70}>
              <li className="surface"><span>{`0${i + 1}`}</span>{b}</li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
