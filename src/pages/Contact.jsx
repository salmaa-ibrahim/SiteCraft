
import { useRef, useState } from 'react'
import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Button from '../components/Button/Button.jsx'
import { submitLead } from '../services/api.js'
import { useSiteData } from '../context/SiteDataContext.jsx'
import { siteContent } from '../data/siteContent.js'
import './Contact.css'

const needs = ['Business Website', 'E-commerce', 'Landing Page', 'Portfolio', 'Something else']
const empty = { name: '', business: '', email: '', whatsapp: '', need: needs[0], message: '' }

function normalizeWhatsAppNumber(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  const urlMatch = raw.match(/(?:wa\.me\/|phone=)([+\d]+)/i)
  let digits = (urlMatch?.[1] || raw).replace(/\D/g, '')
  if (!digits) return ''
  if (digits.length === 11 && digits.startsWith('01')) digits = `2${digits}`
  else if (digits.startsWith('00')) digits = digits.slice(2)
  return digits.length >= 10 && digits.length <= 15 ? digits : ''
}

function getWhatsAppUrl(number, lead) {
  const phone = normalizeWhatsAppNumber(number)
  if (!phone) return ''
  const message = `Hello SiteCraft!\n\nName: ${lead.name}\nBusiness: ${lead.business || 'Not specified'}\nEmail: ${lead.email}\nWhatsApp: ${lead.whatsapp || 'Not specified'}\nProject type: ${lead.need}\nMessage: ${lead.message}`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')
  const [submittedLead, setSubmittedLead] = useState(null)
  const formRef = useRef(null)

  const { content, settings } = useSiteData()

  const email = settings.contact?.email || content.footer?.email || ''
  const phone = settings.contact?.phone || content.footer?.phone || ''
  const instagram = settings.social?.instagram || content.footer?.instagram || 'https://instagram.com/sitecraft.eg'
  // The primary WhatsApp destination is Dashboard > Settings > Social links.
  // Older saved locations remain as compatibility fallbacks for existing sites.
  const whatsapp = [
    settings.social?.whatsapp,
    settings.contact?.whatsapp,
    content.footer?.whatsapp,
    siteContent.footer?.whatsapp,
  ].map(normalizeWhatsAppNumber).find(Boolean) || ''
  const linkedin = settings.social?.linkedin || content.footer?.linkedin || '' 

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setStatus('sending')

    try {
      const lead = { ...form, interest: form.need }

      await submitLead(lead)

      setSubmittedLead(lead)
      setForm(empty)
      setStatus('sent')
    } catch (error) {
  console.error('Project request submission error:', error)
  setStatus('error')
}
  }
  function handleWhatsApp() {
    if (!formRef.current.reportValidity()) return
    const lead = { ...form, interest: form.need }
    const url = getWhatsAppUrl(whatsapp, lead)
    if (!url) {
      setStatus('whatsapp-error')
      return
    }
    // Direct contact must never depend on the leads API/database.
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function openSubmittedWhatsApp() {
  if (!submittedLead) return

  const url = getWhatsAppUrl(whatsapp, submittedLead)

  if (!url) {
    console.error('SiteCraft WhatsApp number is missing or invalid.')
    alert('WhatsApp number is missing or invalid. Add it in Dashboard > Settings > Social links.')
    return
  }

  window.open(url, '_blank', 'noopener,noreferrer')
}

  return (
    <>
      <Seo title="Contact" description="Tell SiteCraft about your project and we’ll get back to you." />

      <div className="container page-hero">
        <SectionTitle as="h1" eyebrow="Contact" title="Let’s build something great." />
      </div>

      <div className="container contact-grid">
        <form ref={formRef} className="surface contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={update} required autoComplete="name" />
          </label>

          <label>
            Business Name
            <input name="business" value={form.business} onChange={update} autoComplete="organization" />
          </label>

          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
          </label>

          <label>
            WhatsApp
            <input type="tel" name="whatsapp" value={form.whatsapp} onChange={update} autoComplete="tel" />
          </label>

          <label className="full">
            What do you need?
            <select name="need" value={form.need} onChange={update}>
              {needs.map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>

          <label className="full">
            Tell us about your project
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
          </label>

          <div className="full contact-actions">
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Start My Project'}
            </Button>

            <Button type="button" disabled={status === 'sending'} onClick={handleWhatsApp}>
              Contact Us on WhatsApp
            </Button>

            {status === 'error' && (
              <p className="form-status error" role="alert">
                We couldn’t submit your project request. Please try again.
              </p>
            )}
            {status === 'whatsapp-error' && (
              <p className="form-status error" role="alert">
                WhatsApp number is missing or invalid. Please check Dashboard → Settings → Social links.
              </p>
            )}
          </div>
        </form>

        <aside className="contact-info">
          <h2>Get in touch</h2>

          {email && <p>Email: <a href={`mailto:${email}`}>{email}</a></p>}
          {/* {phone && <p>Phone: {phone}</p>} */}

          <ul>
            {[
              ['Instagram', instagram],
              ['WhatsApp', whatsapp ? `https://wa.me/${whatsapp}` : ''],
              ['LinkedIn', linkedin],
            ]
              .filter(([, u]) => u)
              .map(([l, u]) => (
                <li key={l}>
                  <a href={u} target="_blank" rel="noreferrer">{l}</a>
                </li>
              ))}
          </ul>
        </aside>
      </div>

      {status === 'sent' && submittedLead && (
        <div className="contact-modal-overlay" onClick={() => setSubmittedLead(null)}>
          <div
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="contact-modal-close"
              onClick={() => setSubmittedLead(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="contact-modal-icon">✓</div>

            <h2 id="contact-modal-title">Your request has been received!</h2>

            <p>
              Thank you for choosing SiteCraft.
              We’ve received your project details and will contact you within 24 hours.
            </p>

            <Button type="button" onClick={openSubmittedWhatsApp}>
              Contact Us on WhatsApp
            </Button>

            <button
              type="button"
              className="contact-modal-dismiss"
              onClick={() => setSubmittedLead(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
