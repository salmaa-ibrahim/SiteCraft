import SectionTitle from '../SectionTitle/SectionTitle.jsx'
import './WhyUs.css'
import { useSiteData } from '../../context/SiteDataContext.jsx'

const items = [
  {
    number: '01',
    eyebrow: 'MAKE IT YOURS',
    title: 'Custom Design',
    text: 'Unique designs that match your brand.',
    image: '/images/why-us/custom-design.webp',
    imageAlt: 'Custom website design presented with a bold red visual',
  },
  {
    number: '02',
    eyebrow: 'ON EVERY SCREEN',
    title: 'Responsive Design',
    text: 'Looks perfect on every screen.',
    image: '/images/why-us/responsive-design.webp',
    imageAlt: 'Responsive website shown across desktop and mobile',
  },
  {
    number: '03',
    eyebrow: 'MADE FOR YOUR GOALS',
    title: 'Built for Your Business',
    text: 'Websites made to fit your needs.',
    image: '/images/why-us/business-goals.webp',
    imageAlt: 'Modern website displayed on a laptop',
  },
  {
    number: '04',
    eyebrow: 'WORKING TOGETHER',
    title: 'Personal Approach',
    text: 'We listen, understand, and support you.',
    image: '/images/why-us/personal-approach.svg',
    imageAlt: 'Customer support headset representing a personal approach',
  },
  {
    number: '05',
    eyebrow: 'BUILT TO BE QUICK',
    title: 'Fast Performance',
    text: 'Lightning-fast websites for a smooth experience.',
    image: '/images/why-us/fast-performance.webp',
    imageAlt: 'Rocket launching from a laptop to represent fast performance',
  },
  {
    number: '06',
    eyebrow: 'BE EASIER TO FIND',
    title: 'SEO Optimized',
    text: 'Get found on Google and reach more customers.',
    image: '/images/why-us/seo-optimized.webp',
    imageAlt: 'Tortoise on a skateboard representing steady long-term SEO growth',
  },
]

function WhyCard({ item }) {
  return (
    <article className="why-card">
      <div className="why-card__top">
        <span className="why-card__number">{item.number}</span>
        <span className="why-card__eyebrow">{item.eyebrow}</span>
      </div>

      <div className="why-card__visual">
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
      </div>

      <div className="why-card__content">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        {/* <a className="why-card__link" href="/contact" aria-label={`Discuss ${item.title} with SiteCraft`}>
          <span>Let’s talk</span>
          <span aria-hidden="true">↗</span>
        </a> */}
      </div>
    </article>
  )
}

export default function WhyUs() {
  const { features } = useSiteData()
  const displayed = features.length ? features : items
  return (
    <section className="section why-us" aria-labelledby="why-us-title">
      <div className="container">
        <div className="why-us-shell">
          <SectionTitle
            eyebrow="THE SITECRAFT DIFFERENCE"
            title="Why work with SiteCraft?"
            text="Everything your business needs for a stronger online presence."
          />

          <div className="why-us-carousel" aria-label="Why work with SiteCraft">
            <div className="why-us-track">
              {[...displayed, ...displayed].map((item, index) => (
                <WhyCard item={item} key={`${item.number}-${index}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
