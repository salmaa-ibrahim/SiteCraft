import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'

export default function LeadsAdmin() {
  const { leads } = useDashboard()
  return (
    <CrudPage
      title="Leads" singular="Lead" collection={leads} defaults={{ status: 'New', interest: 'Business Website' }}
      columns={[
        { key: 'name', label: 'Name' }, { key: 'business', label: 'Business' }, { key: 'interest', label: 'Interested in' },
        { key: 'status', label: 'Status', render: (l) => <span className="badge">{l.status}</span> },
      ]}
      fields={[
        { name: 'name', label: 'Name', type: 'text', required: true }, { name: 'business', label: 'Business', type: 'text' },
        { name: 'email', label: 'Email', type: 'text' }, { name: 'whatsapp', label: 'WhatsApp', type: 'text' },
        { name: 'interest', label: 'Interested in', type: 'select', options: ['Business Website', 'E-commerce', 'Landing Page', 'Portfolio', 'Something else'] },
        { name: 'status', label: 'Status', type: 'select', options: ['New', 'Contacted', 'In Discussion', 'Won', 'Lost'] },
        { name: 'message', label: 'Message', type: 'textarea' },
      ]}
    />
  )
}
