import SettingsForm from './SettingsForm.jsx'
import { useDashboard } from './DashboardContext.jsx'

export default function SettingsAdmin() {
  const { settings, setSettings, saving, contentError } = useDashboard()
  const sections = [
    { key: 'general', title: 'General', fields: [{ name: 'siteName', label: 'Site name' }, { name: 'logo', label: 'Logo', type: 'image' }, { name: 'favicon', label: 'Favicon', type: 'image' }, { name: 'description', label: 'Site description', textarea: true }] },
    { key: 'social', title: 'Social links', fields: [{ name: 'instagram', label: 'Instagram' }, { name: 'whatsapp', label: 'WhatsApp' }, { name: 'linkedin', label: 'LinkedIn' }] },
    { key: 'contact', title: 'Contact', fields: [{ name: 'email', label: 'Email' }, { name: 'phone', label: 'Phone' }, { name: 'hours', label: 'Business hours' }] },
    { key: 'seo', title: 'SEO', fields: [{ name: 'metaTitle', label: 'Meta title' }, { name: 'metaDescription', label: 'Meta description', textarea: true }, { name: 'shareImage', label: 'Social sharing image', type: 'image' }] },
  ]
  return <SettingsForm title="Settings" sections={sections} values={settings} onSave={setSettings} saving={saving} error={contentError} />
}
