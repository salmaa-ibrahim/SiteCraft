import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo.jsx'
import { useSiteData } from '../../context/SiteDataContext.jsx'
import { firstValidWhatsAppNumber, getWhatsAppHref, normalizeSocialUrl } from '../../utils/contactLinks.js'
import './Footer.css'

const links = [['Home', '/'], ['Services', '/services'], ['Work', '/work'], ['About', '/about'], ['Contact', '/contact']]
const services = [
  ['Business Websites', '/services'],
  ['E-commerce', '/services'],
  ['Landing Pages', '/services'],
  ['Portfolio Websites', '/services'],
]

export default function Footer() {
  const { content, settings } = useSiteData()
  const { instagram, whatsapp, linkedin, email } = { ...{instagram:'https://instagram.com/sitecraft.eg',whatsapp:'',linkedin:'',email:''}, ...(content.footer||{}) }
  const instagramUrl = normalizeSocialUrl(settings?.social?.instagram || instagram, 'instagram')
  const whatsappNumber = firstValidWhatsAppNumber(
    settings?.social?.whatsapp, whatsapp, settings?.contact?.whatsapp,
    settings?.contact?.phone, content.footer?.phone
  )
  const whatsappUrl = getWhatsAppHref(whatsappNumber,'Hello Sitecraft, I need to contact with you')
  const linkedinUrl = normalizeSocialUrl(settings?.social?.linkedin || linkedin, 'linkedin')
  const emailAddress = settings?.contact?.email || email
  const phoneNumber = settings?.contact?.phone || content.footer?.phone
  const social = [['Instagram', instagramUrl], ['WhatsApp', whatsappUrl], ['LinkedIn', linkedinUrl]].filter(([, url]) => url)

  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Logo />
          <p className="footer-tagline">Web design &amp; development studio crafting modern digital experiences for ambitious businesses.</p>
          <Link className="footer-cta" to="/contact">Start your project <span aria-hidden="true">↗</span></Link>
        </div>

        <nav className="footer-column" aria-label="Footer navigation">
          <h3>Explore</h3>
          {links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>

        <nav className="footer-column" aria-label="Footer services">
          <h3>Services</h3>
          {services.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
        </nav>

        <div className="footer-column footer-social">
          <h3>Connect</h3>
          {social.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a>)}
          {emailAddress && <a href={`mailto:${emailAddress}`}>{emailAddress}</a>}
          {/* {phoneNumber && <a href={`tel:${String(phoneNumber).replace(/[^+\d]/g, '')}`}>{phoneNumber}</a>} */}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 SiteCraft. All rights reserved.</span>
        <span>Built with intention.</span>
      </div>
    </footer>
  )
}
