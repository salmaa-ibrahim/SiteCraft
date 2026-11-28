import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'

export default function ClientsAdmin() {
  const { clients } = useDashboard()
  return (
    <CrudPage
      title="Clients" singular="Client" collection={clients} defaults={{ status: 'Active' }}
      columns={[
        { key: 'name', label: 'Client' }, { key: 'business', label: 'Business' }, { key: 'project', label: 'Project' },
        { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', render: (c) => <span className="badge">{c.status}</span> },
      ]}
      fields={[
        { name: 'name', label: 'Client name', type: 'text', required: true }, { name: 'business', label: 'Business', type: 'text' },
        { name: 'email', label: 'Email', type: 'text' }, { name: 'whatsapp', label: 'WhatsApp', type: 'text' },
        { name: 'project', label: 'Project', type: 'text' }, { name: 'date', label: 'Date', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Completed', 'Paused'] },
        { name: 'notes', label: 'Notes', type: 'textarea' },
      ]}
    />
  )
}
