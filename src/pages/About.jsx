import Seo from '../components/Seo/Seo.jsx'
import AboutIntro from '../components/AboutIntro/AboutIntro.jsx'
import WhyUs from '../components/WhyUs/WhyUs.jsx'
import Founder from '../components/Founder/Founder.jsx'
import CTA from '../components/CTA/CTA.jsx'
import { useSiteData } from '../context/SiteDataContext.jsx'

export default function About() {
  const { content } = useSiteData()
  const description = content.about?.description || 'SiteCraft is a web design and development studio focused on creating modern, responsive, and purposeful websites for businesses and brands.'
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
