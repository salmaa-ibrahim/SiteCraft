import { useState } from 'react'
import Seo from '../components/Seo/Seo.jsx'
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx'
import Button from '../components/Button/Button.jsx'
import { submitLead } from '../services/api.js'
import { siteContent } from '../data/siteContent.js'
import './Contact.css'

const needs = ['Business Website', 'E-commerce', 'Landing Page', 'Portfolio', 'Something else']
const empty = { name: '', business: '', email: '', whatsapp: '', need: needs[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const { email, phone, instagram, whatsapp, linkedin } = siteContent.footer

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitLead(form) // swap the implementation in services/api.js
      setForm(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Seo title="Contact" description="Tell SiteCraft about your project and we’ll get back to you." />
      <div className="container page-hero"><SectionTitle as="h1" eyebrow="Contact" title="Let’s build something great." /></div>
      <div className="container contact-grid">
        <form className="surface contact-form" onSubmit={handleSubmit}>
          <label>Name<input name="name" value={form.name} onChange={update} required autoComplete="name" /></label>
          <label>Business Name<input name="business" value={form.business} onChange={update} autoComplete="organization" /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" /></label>
          <label>WhatsApp<input type="tel" name="whatsapp" value={form.whatsapp} onChange={update} autoComplete="tel" /></label>
          <label className="full">What do you need?
            <select name="need" value={form.need} onChange={update}>{needs.map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <label className="full">Tell us about your project<textarea name="message" rows="5" value={form.message} onChange={update} required /></label>
          <div className="full">
            <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Start My Project'}</Button>
            <p className="form-status" role="status">
              {status === 'sent' && 'Thank you! We’ll be in touch soon.'}
              {status === 'error' && 'Something went wrong. Please try again.'}
            </p>
          </div>
        </form>
        <aside className="contact-info">
          <h2>Get in touch</h2>
          {email && <p>Email: <a href={`mailto:${email}`}>{email}</a></p>}
          {phone && <p>Phone: {phone}</p>}
          <ul>
            {[['Instagram', instagram], ['WhatsApp', whatsapp], ['LinkedIn', linkedin]].filter(([, u]) => u).map(([l, u]) => (
              <li key={l}><a href={u} target="_blank" rel="noreferrer">{l}</a></li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
