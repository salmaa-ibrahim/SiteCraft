import SettingsForm from './SettingsForm.jsx'
import { useDashboard } from './DashboardContext.jsx'
import { services } from '../data/services.js'

export default function ContentAdmin() {
  const { content, setContent, saving, contentError } = useDashboard()
  const sections = [
    { key: 'hero', title: 'Hero', fields: [{ name: 'title', label: 'Title' }, { name: 'subtitle', label: 'Subtitle', textarea: true }, { name: 'cta', label: 'CTA text' }] },
    { key: 'about', title: 'About', fields: [{ name: 'title', label: 'Title' }, { name: 'description', label: 'Description', textarea: true }] },
    { key: 'services', title: 'Services', fields: services.flatMap((_, i) => [{ name: `title${i}`, label: `Service ${i + 1} title` }, { name: `desc${i}`, label: `Service ${i + 1} description` }]) },
    { key: 'cta', title: 'CTA', fields: [{ name: 'title', label: 'Title' }, { name: 'description', label: 'Description', textarea: true }, { name: 'button', label: 'Button text' }] },
    { key: 'footer', title: 'Footer', fields: [{ name: 'email', label: 'Email' }, { name: 'phone', label: 'Phone' }, { name: 'instagram', label: 'Instagram URL' }, { name: 'whatsapp', label: 'WhatsApp number (local Egyptian or international format)' }, { name: 'linkedin', label: 'LinkedIn URL' }] },
  ]
  return <SettingsForm title="Website Content" sections={sections} values={content} onSave={setContent} saving={saving} error={contentError} />
}
