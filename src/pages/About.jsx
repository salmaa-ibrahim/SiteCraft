import Seo from '../components/Seo/Seo.jsx'
import AboutIntro from '../components/AboutIntro/AboutIntro.jsx'
import WhyUs from '../components/WhyUs/WhyUs.jsx'
import Founder from '../components/Founder/Founder.jsx'
import CTA from '../components/CTA/CTA.jsx'
import { siteContent } from '../data/siteContent.js'

export default function About() {
  const { description } = siteContent.about
  return (
    <>
      <Seo title="About" description={description} />
      <AboutIntro />
      <WhyUs />
      <Founder />
      <CTA />
    </>
  )
}
