import Seo from '../components/Seo/Seo.jsx'
import Hero from '../components/Hero/Hero.jsx'
import DigitalPresence from '../components/DigitalPresence/DigitalPresence.jsx'
import Services from '../components/Services/Services.jsx'
import WhyWebsite from '../components/WhyWebsite/WhyWebsite.jsx'
import Portfolio from '../components/Portfolio/Portfolio.jsx'
import WhyUs from '../components/WhyUs/WhyUs.jsx'
import Tech from '../components/Tech/Tech.jsx'
import Founder from '../components/Founder/Founder.jsx'
import Testimonials from '../components/Testimonials/Testimonials.jsx'
import CTA from '../components/CTA/CTA.jsx'

export default function Home() {
  return (
    <>
      <Seo description="SiteCraft is a modern Egyptian web design and development studio. We craft websites that make businesses stand out." />
      <Hero />
      <DigitalPresence />
      <Services />
      {/* <WhyWebsite /> */}
      <Portfolio homeOnly />
      <WhyUs />
      <Founder />
      <Tech />
      <Testimonials />
      <CTA />
    </>
  )
}
