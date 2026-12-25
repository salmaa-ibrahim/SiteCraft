
import { useRef, useState } from 'react'
import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Button from '../components/Button/Button.jsx'
import { submitLead } from '../services/api.js'
import { useSiteData } from '../context/SiteDataContext.jsx'
import './Contact.css'

const needs = ['Business Website', 'E-commerce', 'Landing Page', 'Portfolio', 'Something else']
const empty = { name: '', business: '', email: '', whatsapp: '', need: needs[0], message: '' }

function getWhatsAppUrl(number, lead) {
  const phone = String(number || '').replace(/\D/g, '')

  if (!phone) return null

  const normalizedPhone = phone.startsWith('0')
    ? `20${phone.slice(1)}`
    : phone.startsWith('20')
      ? phone
      : `20${phone}`

  const message = `Hello SiteCraft!

Name: ${lead.name}
Business: ${lead.business || 'Not specified'}
Email: ${lead.email}
WhatsApp: ${lead.whatsapp || 'Not specified'}
Project type: ${lead.need}
Message: ${lead.message}`

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')
  const [submittedLead, setSubmittedLead] = useState(null)
  const formRef = useRef(null)

  const { content } = useSiteData()

  const {
    email,
    phone,
    instagram,
    whatsapp,
    linkedin
  } = {
    email: '',
    phone: '',
    instagram: 'https://instagram.com/sitecraft.eg',
    whatsapp: '',
    linkedin: '',
    ...(content.footer || {})
  }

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
  console.error('WhatsApp submission error:', error)
  setStatus('error')
}
  }

 async function handleWhatsApp() {
  console.log('WhatsApp button clicked')
    if (!formRef.current.reportValidity()) return

    const lead = { ...form, interest: form.need }
    const url = getWhatsAppUrl(whatsapp, lead)

    if (!url) {
      setStatus('error')
      return
    }

    const newWindow = window.open('about:blank', '_blank')

    setStatus('sending')

    try {
      await submitLead(lead)

      setForm(empty)
      setStatus('idle')

      if (newWindow) {
        newWindow.location.href = url
      } else {
        window.location.href = url
      }
    } catch {
      if (newWindow) newWindow.close()
      setStatus('error')
    }
  }

 function openSubmittedWhatsApp() {
  if (!submittedLead) return

  const url = getWhatsAppUrl(whatsapp, submittedLead)

  if (!url) {
    console.error('SiteCraft WhatsApp number is missing or invalid.')
    alert('WhatsApp number is missing. Please check the Footer settings.')
    return
  }

  window.location.href = url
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
                Something went wrong. Please try again.
              </p>
            )}
          </div>
        </form>

        <aside className="contact-info">
          <h2>Get in touch</h2>

          {email && <p>Email: <a href={`mailto:${email}`}>{email}</a></p>}
          {phone && <p>Phone: {phone}</p>}

          <ul>
            {[['Instagram', instagram], ['WhatsApp', whatsapp], ['LinkedIn', linkedin]]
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
