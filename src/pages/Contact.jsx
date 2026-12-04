
import { useRef, useState } from 'react'
import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Button from '../components/Button/Button.jsx'
import { submitLead } from '../services/api.js'
import { siteContent } from '../data/siteContent.js'
import './Contact.css'

const needs = [
  'Business Website',
  'E-commerce',
  'Landing Page',
  'Portfolio',
  'Something else',
]

const empty = {
  name: '',
  business: '',
  email: '',
  whatsapp: '',
  need: needs[0],
  message: '',
}

const SITECRAFT_WHATSAPP = '201141341192'

function createWhatsAppUrl(lead) {
  const message = [
    'Hello SiteCraft! I would like to discuss my project.',
    '',
    `Name: ${lead.name}`,
    `Business: ${lead.business || 'Not provided'}`,
    `Email: ${lead.email}`,
    `My WhatsApp: ${lead.whatsapp || 'Not provided'}`,
    `Project type: ${lead.need}`,
    `Project details: ${lead.message}`,
  ].join('\n')

  return `https://wa.me/${SITECRAFT_WHATSAPP}?text=${encodeURIComponent(message)}`
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [savedLead, setSavedLead] = useState(null)

  const formRef = useRef(null)
  const sendingRef = useRef(false)

  const { email, phone, instagram, whatsapp, linkedin } = siteContent.footer

  const update = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }))
  }

  async function saveLead() {
    if (!formRef.current.reportValidity() || sendingRef.current) return null

    sendingRef.current = true
    setStatus('sending')
    setErrorMessage('')

    try {
      const lead = { ...form }

      await submitLead(lead)

      setSavedLead(lead)
      setForm(empty)
      setStatus('sent')
      setShowSuccess(true)

      return lead
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error.message || 'Something went wrong. Please try again.'
      )

      return null
    } finally {
      sendingRef.current = false
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await saveLead()
  }

  async function handleWhatsAppFromForm() {
    if (!formRef.current.reportValidity() || sendingRef.current) return

    // Open a blank tab immediately to avoid popup blockers.
    const whatsappTab = window.open('about:blank', '_blank')

    if (!whatsappTab) {
      setErrorMessage('Please allow pop-ups to continue to WhatsApp.')
      setStatus('error')
      return
    }

    const lead = await saveLead()

    if (lead) {
      whatsappTab.location.href = createWhatsAppUrl(lead)
    } else {
      whatsappTab.close()
    }
  }

  function handleWhatsAppFromPopup() {
    if (!savedLead) return

    window.open(
      createWhatsAppUrl(savedLead),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Tell SiteCraft about your project and we’ll get back to you."
      />

      <div className="container page-hero">
        <SectionTitle
          as="h1"
          eyebrow="Contact"
          title="Let’s build something great."
        />
      </div>

      <div className="container contact-grid">
        <form
          ref={formRef}
          className="surface contact-form"
          onSubmit={handleSubmit}
        >
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={update}
              required
              autoComplete="name"
            />
          </label>

          <label>
            Business Name
            <input
              name="business"
              value={form.business}
              onChange={update}
              autoComplete="organization"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              required
              autoComplete="email"
            />
          </label>

          <label>
            WhatsApp
            <input
              type="tel"
              name="whatsapp"
              value={form.whatsapp}
              onChange={update}
              autoComplete="tel"
            />
          </label>

          <label className="full">
            What do you need?
            <select
              name="need"
              value={form.need}
              onChange={update}
            >
              {needs.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>

          <label className="full">
            Tell us about your project
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={update}
              required
            />
          </label>

          <div className="full contact-actions">
            <Button
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Submitting…' : 'Start My Project'}
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={status === 'sending'}
              onClick={handleWhatsAppFromForm}
            >
              Contact on WhatsApp
            </Button>

            <p className="form-status" role="status">
              {status === 'error' && errorMessage}
            </p>
          </div>
        </form>

        <aside className="contact-info">
          <h2>Get in touch</h2>

          {email && (
            <p>
              Email: <a href={`mailto:${email}`}>{email}</a>
            </p>
          )}

          {phone && <p>Phone: {phone}</p>}

          <ul>
            {[
              ['Instagram', instagram],
              ['WhatsApp', whatsapp],
              ['LinkedIn', linkedin],
            ]
              .filter(([, url]) => url)
              .map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
          </ul>
        </aside>
      </div>

      {showSuccess && (
        <div
          className="success-modal-backdrop"
          role="presentation"
          onClick={() => setShowSuccess(false)}
        >
          <div
            className="success-modal surface"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="success-modal-close"
              aria-label="Close"
              onClick={() => setShowSuccess(false)}
            >
              ×
            </button>

            <div className="success-icon" aria-hidden="true">
              ✓
            </div>

            <span className="success-eyebrow">
              Request received
            </span>

            <h2 id="success-title">
              Your project request has been submitted.
            </h2>

            <p>
              Thank you for reaching out to SiteCraft.
              We’ve received your request and will contact you within 24 hours.
            </p>

            <div className="success-modal-actions">
              <Button
                type="button"
                onClick={handleWhatsAppFromPopup}
              >
                Contact Us on WhatsApp
              </Button>

              <button
                type="button"
                className="success-done"
                onClick={() => setShowSuccess(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
